"""Rule evaluation engine for Shutter Matic."""

from __future__ import annotations

import logging
from contextlib import contextmanager
from datetime import date, datetime, time, timedelta
from time import monotonic
from typing import TYPE_CHECKING, Any

from homeassistant.util import dt as dt_util

from .models import ComfortMode, Condition, ConditionType, CoverConfig, CoverTarget, Rule
from .sun import get_sun_position, get_sunrise_time, get_sunset_time, is_sun_on_facade

if TYPE_CHECKING:
    from collections.abc import Iterator

    from homeassistant.core import HomeAssistant

    from .storage import ShutterMaticStorage

_LOGGER = logging.getLogger(__name__)

# How long to keep using the last known comfort mode when the indoor temp
# sensor goes unavailable (e.g. Zigbee bridge restart). Prevents brief sensor
# outages from dropping the shading rule and triggering a fallback movement.
COMFORT_SENSOR_GRACE_PERIOD = 900  # seconds

_WEATHER_MAP: dict[str, set[str]] = {
    "sunny": {"sunny", "clear", "clear-night"},
    "clear": {"clear", "clear-night"},
    "cloudy": {"cloudy", "fog", "hazy", "overcast", "partlycloudy", "partly-cloudy"},
    "rainy": {"rainy", "pouring", "lightning", "lightning-rainy", "hail"},
    "snowy": {"snowy", "snowy-rainy"},
    "windy": {"windy", "exceptional"},
}

# Condition types whose result depends on a specific cover/facade context
# (facade azimuth, per-cover comfort range/sensor). They cannot be previewed
# in the rule editor without one and report evaluable=False.
_CONTEXT_DEPENDENT_TYPES: frozenset = frozenset({ConditionType.SUN_ON_FACADE, ConditionType.TEMPERATURE_COMFORT})

# Conditions whose future value follows from the clock and calendar alone
_SUN_EVENT_TYPES: dict[ConditionType, str] = {
    ConditionType.TIME_AFTER_SUNRISE: "sunrise",
    ConditionType.TIME_BEFORE_SUNRISE: "sunrise",
    ConditionType.TIME_AFTER_SUNSET: "sunset",
    ConditionType.TIME_BEFORE_SUNSET: "sunset",
}
_CLOCK_TYPES: frozenset = frozenset({ConditionType.TIME_BETWEEN, ConditionType.DAY_OF_WEEK, *_SUN_EVENT_TYPES})

# How far the forecast looks ahead (two weeks cover a holiday break)
FORECAST_DAYS = 15


class RuleEngine:
    """Evaluate rules and determine cover positions."""

    def __init__(self, hass: HomeAssistant, storage: ShutterMaticStorage) -> None:
        """Initialize rule engine."""
        self.hass = hass
        self.storage = storage
        self._last_comfort_mode: dict[str, ComfortMode] = {}
        self._last_comfort_read: dict[str, float] = {}
        # Hysteresis state for threshold comparisons, keyed by
        # (sensor_id, threshold, above, hysteresis) so it survives rule edits
        # and is shared only by genuinely identical checks.
        self._threshold_states: dict[tuple[str, float, bool, float], bool] = {}
        # Future workdays per Workday sensor, filled by the coordinator
        self.workday_calendar: dict[str, dict[date, bool]] = {}

    def evaluate_cover(self, cover: CoverConfig) -> CoverTarget | None:
        """Evaluate rules for a cover and return target position/tilt.

        Returns:
            CoverTarget with position (and optional tilt) or None if no rule matches.
        """
        active_scenario = self.storage.active_scenario
        matching_rules: list[tuple[int, str, Rule]] = []

        for rule in self.storage.rules.values():
            if not rule.enabled:
                continue

            if not self._rule_applies_to_cover(rule, cover):
                continue

            if not self._rule_active_in_scenario(rule, active_scenario):
                continue

            if self._evaluate_conditions(rule, cover):
                matching_rules.append((rule.priority, rule.id, rule))

        if not matching_rules:
            _LOGGER.debug("[%s] No rule matched", cover.entity_id)
            return None

        # Sort by priority desc, then by rule ID asc for deterministic order
        matching_rules.sort(key=lambda x: (-x[0], x[1]))
        winner = matching_rules[0][2]
        override = winner.cover_positions.get(cover.entity_id, {})
        position = override.get("position", winner.target_position)
        _LOGGER.debug(
            "[%s] Rule '%s' (P%d) -> position %d",
            cover.entity_id,
            winner.name,
            winner.priority,
            position,
        )
        return CoverTarget(
            position=position,
            tilt_position=override.get("tilt_position", winner.target_tilt_position),
            rule_id=winner.id,
            rule_name=winner.name,
        )

    def forecast(self, cover: CoverConfig) -> dict[str, Any]:
        """Describe the current and the upcoming rule of a cover, for the panel.

        Returns the rule winning now, the next rule taking over by clock or
        calendar (next_*; periods without a rule are skipped, the cover does not
        move then), and a rule of higher priority that only waits for other
        conditions (waiting). Workdays and holidays come from workday_calendar;
        all other conditions are assumed to stay as they are now. calendar_missing
        tells that a workday condition had no calendar and was held as well.
        Runtime hysteresis state is left untouched.
        """
        with self._preserved_state():
            rules = self._rules_by_priority(cover)
            # (rule, condition) -> value now, for everything the clock cannot predict
            held = {
                (rule.id, index): self._evaluate_condition(condition, cover, update_state=False)
                for rule in rules
                for index, condition in enumerate(rule.conditions)
                if not self._is_scheduled(condition)
            }
            now = dt_util.now()
            current = self._winner_at(rules, held, now)
            result: dict[str, Any] = {
                "current_rule_id": current.id if current else None,
                "current_rule_name": current.name if current else None,
                "next_rule_id": None,
                "next_rule_name": None,
                "next_at": None,
                "waiting": self._waiting_rule(rules, held, current, now),
                "calendar_missing": any(
                    condition.type == ConditionType.WORKDAY and not self._is_scheduled(condition)
                    for rule in rules
                    for condition in rule.conditions
                ),
            }
            previous = current
            for moment in self._clock_boundaries(rules, now):
                winner = self._winner_at(rules, held, moment)
                if (winner.id if winner else None) == (previous.id if previous else None):
                    continue
                if winner is not None:
                    result.update(next_rule_id=winner.id, next_rule_name=winner.name, next_at=moment.timestamp())
                    break
                previous = winner
        return result

    def rule_forecast(self, rule: Rule, covers: list[CoverConfig]) -> dict[str, Any]:
        """Describe when the conditions of a rule next start to match, for the panel.

        Priorities are ignored. waiting lists conditions the clock cannot
        predict and that are not met now; next_at then assumes they will be.
        With several covers (a facade condition differs between them) the
        earliest start that needs no waiting wins.
        """
        with self._preserved_state():
            rules = [rule]
            now = dt_util.now()
            boundaries = self._clock_boundaries(rules, now)
            outcomes: list[tuple[float | None, list[Condition]]] = []
            active = False
            for cover in covers:
                held = {
                    (rule.id, index): self._evaluate_condition(condition, cover, update_state=False)
                    for index, condition in enumerate(rule.conditions)
                    if not self._is_scheduled(condition)
                }
                active = active or self._winner_at(rules, held, now) is not None
                waiting = [rule.conditions[index] for (_, index), met in held.items() if not met]
                if rule.condition_operator != "or":
                    held = dict.fromkeys(held, True)
                previous = self._winner_at(rules, held, now) is not None
                next_at = None
                for moment in boundaries:
                    met = self._winner_at(rules, held, moment) is not None
                    if met and not previous:
                        next_at = moment.timestamp()
                        break
                    previous = met
                outcomes.append((next_at, waiting))
        # Earliest certain start, else earliest conditional one
        next_at, waiting = min(outcomes, key=lambda o: (bool(o[1]), o[0] is None, o[0] or 0), default=(None, []))
        return {
            "active": active,
            "next_at": next_at,
            "waiting": [condition.to_dict() for condition in waiting],
            "calendar_missing": any(
                c.type == ConditionType.WORKDAY and not self._is_scheduled(c) for c in rule.conditions
            ),
        }

    @contextmanager
    def _preserved_state(self) -> Iterator[None]:
        """Restore comfort and threshold hysteresis after a read-only evaluation."""
        saved = (dict(self._last_comfort_mode), dict(self._last_comfort_read), dict(self._threshold_states))
        try:
            yield
        finally:
            self._last_comfort_mode, self._last_comfort_read, self._threshold_states = saved

    def _rules_by_priority(self, cover: CoverConfig) -> list[Rule]:
        """Enabled rules of the active scenario that apply to a cover, winner first."""
        scenario = self.storage.active_scenario
        rules = [
            rule
            for rule in self.storage.rules.values()
            if rule.enabled
            and self._rule_applies_to_cover(rule, cover)
            and self._rule_active_in_scenario(rule, scenario)
        ]
        return sorted(rules, key=lambda rule: (-rule.priority, rule.id))

    def calendar_entity(self, condition: Condition) -> str | None:
        """Entity of a condition that a workday calendar could predict."""
        if condition.type not in (ConditionType.WORKDAY, ConditionType.STATE_IS):
            return None
        entity_id = condition.params.get("entity_id") or condition.params.get("entity")
        if entity_id is None and condition.type == ConditionType.WORKDAY:
            entity_id = self.storage.workday_sensor
        return entity_id

    def _is_scheduled(self, condition: Condition) -> bool:
        """True if the future value of a condition is known in advance."""
        return condition.type in _CLOCK_TYPES or self.calendar_entity(condition) in self.workday_calendar

    def _evaluate_scheduled_condition(self, condition: Condition, at: datetime) -> bool:
        """Evaluate a clock or calendar condition at a given moment."""
        if condition.type in (ConditionType.WORKDAY, ConditionType.STATE_IS):
            entity_id = self.calendar_entity(condition)
            workday = self.workday_calendar.get(entity_id, {}).get(at.date())
            # Today the sensor itself decides, like in the running automation
            if at.date() == dt_util.now().date() or workday is None:
                return self._evaluate_condition(condition, None, update_state=False)  # type: ignore[arg-type]
            expected = condition.params.get("state") or "on"
            return ("on" if workday else "off") == str(expected)
        if condition.type == ConditionType.TIME_BETWEEN:
            return self._eval_time_between(condition, at)
        if condition.type == ConditionType.DAY_OF_WEEK:
            return self._eval_day_of_week(condition, at)
        event_fn = get_sunrise_time if _SUN_EVENT_TYPES[condition.type] == "sunrise" else get_sunset_time
        if condition.type in (ConditionType.TIME_AFTER_SUNRISE, ConditionType.TIME_AFTER_SUNSET):
            return self._eval_time_after_sun_event(condition, event_fn, at)
        return self._eval_time_before_sun_event(condition, event_fn, at)

    def _winner_at(self, rules: list[Rule], held: dict[tuple[str, int], bool], at: datetime) -> Rule | None:
        """First rule matching at a moment, with non-clock conditions held."""
        for rule in rules:
            if not rule.conditions:
                return rule
            evaluator = any if rule.condition_operator == "or" else all
            if evaluator(
                self._evaluate_scheduled_condition(c, at) if self._is_scheduled(c) else held[(rule.id, i)]
                for i, c in enumerate(rule.conditions)
            ):
                return rule
        return None

    def _waiting_rule(
        self, rules: list[Rule], held: dict[tuple[str, int], bool], current: Rule | None, now: datetime
    ) -> dict[str, Any] | None:
        """Highest rule above the winner that a non-clock condition could bring in."""
        for rule in rules:
            if current is not None and rule.id == current.id:
                return None
            unmet = [c for i, c in enumerate(rule.conditions) if not self._is_scheduled(c) and not held[(rule.id, i)]]
            if not unmet:
                continue
            if rule.condition_operator != "or" and not all(
                self._evaluate_scheduled_condition(c, now) for c in rule.conditions if self._is_scheduled(c)
            ):
                continue
            return {"rule_id": rule.id, "rule_name": rule.name, "conditions": [c.to_dict() for c in unmet]}
        return None

    def _clock_boundaries(self, rules: list[Rule], now: datetime) -> list[datetime]:
        """Future moments at which a clock or calendar condition can flip."""
        conditions = [c for rule in rules for c in rule.conditions if self._is_scheduled(c)]
        if not conditions:
            return []
        moments: set[datetime] = set()
        # From yesterday: a sun window with a duration may still be running
        for offset in range(-1, FORECAST_DAYS):
            day = now.date() + timedelta(days=offset)
            midnight = datetime.combine(day, time(0, 0), tzinfo=now.tzinfo)
            moments.add(midnight)
            for condition in conditions:
                try:
                    if condition.type == ConditionType.TIME_BETWEEN:
                        for key, legacy, default, shift in (
                            ("start_time", "start", "00:00", 0),
                            ("end_time", "end", "23:59", 1),
                        ):
                            value = condition.params.get(key) or condition.params.get(legacy, default)
                            hour, minute = (int(part) for part in value.split(":")[:2])
                            moments.add(
                                datetime.combine(day, time(hour, minute), tzinfo=now.tzinfo) + timedelta(minutes=shift)
                            )
                    elif condition.type in _SUN_EVENT_TYPES:
                        event_fn = (
                            get_sunrise_time if _SUN_EVENT_TYPES[condition.type] == "sunrise" else get_sunset_time
                        )
                        event = event_fn(self.hass, midnight + timedelta(hours=12))
                        if event is not None:
                            target = event + int(condition.params.get("offset", 0)) * 60 + 1
                            moments.add(datetime.fromtimestamp(target, tz=now.tzinfo))
                            if duration := self._sun_duration(condition):
                                moments.add(datetime.fromtimestamp(target + duration * 60, tz=now.tzinfo))
                except ValueError, TypeError, AttributeError:
                    continue
        return sorted(moment for moment in moments if moment > now)

    def _rule_applies_to_cover(self, rule: Rule, cover: CoverConfig) -> bool:
        """Check if rule applies to cover.

        Rules without conditions AND without cover/facade assignments are
        treated as incomplete and do not match any cover.
        """
        if rule.cover_ids and cover.entity_id in rule.cover_ids:
            return True

        if rule.facade_ids and cover.facade_id in rule.facade_ids:
            return True

        # Global rule (no specific assignments) requires at least one condition
        if not rule.cover_ids and not rule.facade_ids:
            return bool(rule.conditions)

        return False

    def _rule_active_in_scenario(self, rule: Rule, scenario_id: str) -> bool:
        """Check if rule is active in current scenario.

        Uses simple blacklist logic: rules are active unless explicitly
        disabled in the scenario's rules_disabled list.
        """
        scenario = self.storage.scenarios.get(scenario_id)
        if scenario is None:
            return True
        return rule.id not in scenario.rules_disabled

    def _evaluate_conditions(self, rule: Rule, cover: CoverConfig) -> bool:
        """Evaluate all conditions of a rule.

        Supports AND and OR operators:
        - AND (default): All conditions must be true
        - OR: At least one condition must be true
        """
        if not rule.conditions:
            return True
        evaluator = any if rule.condition_operator == "or" else all
        return evaluator(self._evaluate_condition(c, cover) for c in rule.conditions)

    def conditions_met(self, rule: Rule, cover: CoverConfig) -> bool:
        """Whether the conditions of a rule hold for a cover right now.

        For a run by hand: priorities and scenarios do not count, and the
        deadbands of the automation are left as they are.
        """
        if not rule.conditions:
            return True
        evaluator = any if rule.condition_operator == "or" else all
        return evaluator(self._evaluate_condition(c, cover, update_state=False) for c in rule.conditions)

    def _evaluate_condition(self, condition: Condition, cover: CoverConfig, *, update_state: bool = True) -> bool:
        """Evaluate a single condition.

        update_state=False keeps threshold hysteresis state untouched, so the
        rule editor's live preview cannot shift the runtime deadband.
        """
        try:
            match condition.type:
                case ConditionType.SUN_ON_FACADE:
                    return self._eval_sun_on_facade(condition, cover)
                case ConditionType.SUN_ELEVATION_ABOVE:
                    return self._eval_sun_elevation(condition, above=True)
                case ConditionType.SUN_ELEVATION_BELOW:
                    return self._eval_sun_elevation(condition, above=False)
                case ConditionType.TEMPERATURE_ABOVE:
                    return self._eval_temp_threshold(condition, above=True, update_state=update_state)
                case ConditionType.TEMPERATURE_BELOW:
                    return self._eval_temp_threshold(condition, above=False, update_state=update_state)
                case ConditionType.TIME_BETWEEN:
                    return self._eval_time_between(condition)
                case ConditionType.TIME_AFTER_SUNRISE:
                    return self._eval_time_after_sun_event(condition, get_sunrise_time)
                case ConditionType.TIME_AFTER_SUNSET:
                    return self._eval_time_after_sun_event(condition, get_sunset_time)
                case ConditionType.TIME_BEFORE_SUNRISE:
                    return self._eval_time_before_sun_event(condition, get_sunrise_time)
                case ConditionType.TIME_BEFORE_SUNSET:
                    return self._eval_time_before_sun_event(condition, get_sunset_time)
                case ConditionType.STATE_IS:
                    return self._eval_state_is(condition)
                case ConditionType.NUMERIC_STATE:
                    return self._eval_numeric_state(condition, update_state=update_state)
                case ConditionType.TEMPERATURE_COMFORT:
                    return self._eval_temp_comfort(condition, cover)
                case ConditionType.WEATHER_IS:
                    return self._eval_weather_is(condition)
                case ConditionType.DAY_OF_WEEK:
                    return self._eval_day_of_week(condition)
                case ConditionType.WORKDAY:
                    return self._eval_workday(condition)
                case _:
                    _LOGGER.warning("Unknown condition type: %s", condition.type)
                    return False
        except Exception as err:
            _LOGGER.error("Error evaluating condition %s: %s", condition.type, err, exc_info=True)
            return False

    def preview_condition(self, condition: Condition) -> dict[str, Any]:
        """Evaluate a condition for the rule editor's live preview.

        Returns a context-free snapshot: whether the condition currently
        matches plus the raw, language-neutral actual value (the panel
        localizes it). Context-dependent types (sun_on_facade,
        temperature_comfort) need a cover and return {"evaluable": False}.

        Side-effect free: only the stateless global _eval_* helpers run, so
        the comfort grace-period state is never touched.
        """
        if condition.type in _CONTEXT_DEPENDENT_TYPES:
            return {"evaluable": False}
        try:
            # cover is unused for global condition types (filtered above)
            matched = self._evaluate_condition(
                condition,
                None,
                update_state=False,  # type: ignore[arg-type]
            )
            actual, kind = self._preview_actual(condition)
            return {"evaluable": True, "matched": matched, "actual": actual, "kind": kind}
        except Exception as err:  # defensive: preview must never raise
            _LOGGER.debug("preview_condition(%s) failed: %s", condition.type, err)
            return {"evaluable": True, "matched": False, "actual": None, "kind": None}

    def _preview_actual(self, condition: Condition) -> tuple[Any, str | None]:
        """Return (actual_value, kind) for a global condition's current reading."""
        t = condition.type
        if t in (ConditionType.SUN_ELEVATION_ABOVE, ConditionType.SUN_ELEVATION_BELOW):
            position = get_sun_position(self.hass)
            return (round(position[1], 1) if position else None), "elevation"
        if t in (ConditionType.TEMPERATURE_ABOVE, ConditionType.TEMPERATURE_BELOW):
            sensor_id = condition.params.get("sensor") or self.storage.outdoor_temp_sensor
            return self._read_float_state(sensor_id), "temp"
        if t == ConditionType.TIME_BETWEEN:
            return dt_util.now().strftime("%H:%M"), "time"
        if t in (
            ConditionType.TIME_AFTER_SUNRISE,
            ConditionType.TIME_BEFORE_SUNRISE,
            ConditionType.TIME_AFTER_SUNSET,
            ConditionType.TIME_BEFORE_SUNSET,
        ):
            return self._preview_sun_time(condition), "sun_time"
        if t == ConditionType.NUMERIC_STATE:
            entity_id = condition.params.get("entity_id") or condition.params.get("entity")
            return self._read_float_state(entity_id), "numeric"
        if t == ConditionType.STATE_IS:
            entity_id = condition.params.get("entity_id") or condition.params.get("entity")
            return self._read_state(entity_id), "state"
        if t == ConditionType.WEATHER_IS:
            entity_id = condition.params.get("entity") or self.storage.weather_entity
            return self._read_state(entity_id), "weather"
        if t == ConditionType.DAY_OF_WEEK:
            codes = ("mon", "tue", "wed", "thu", "fri", "sat", "sun")
            return codes[dt_util.now().weekday()], "day"
        if t == ConditionType.WORKDAY:
            entity_id = condition.params.get("entity_id") or self.storage.workday_sensor
            return self._read_state(entity_id), "workday"
        return None, None

    def _preview_sun_time(self, condition: Condition) -> str | None:
        """Compute the threshold clock time (sun event + offset) as HH:MM."""
        event_fn = get_sunrise_time if "sunrise" in condition.type.value else get_sunset_time
        event_time = event_fn(self.hass)
        if event_time is None:
            return None
        try:
            offset = int(condition.params.get("offset", 0))
        except ValueError, TypeError:
            offset = 0
        target = dt_util.as_local(dt_util.utc_from_timestamp(event_time + offset * 60))
        return target.strftime("%H:%M")

    def _read_state(self, entity_id: str | None) -> str | None:
        """Return an entity's raw state string, or None if missing/unavailable."""
        if not entity_id:
            return None
        state = self.hass.states.get(entity_id)
        if state is None or state.state in ("unavailable", "unknown"):
            return None
        return state.state

    def _read_float_state(self, entity_id: str | None) -> float | None:
        """Return an entity's numeric state rounded to 1 decimal, or None."""
        if not entity_id:
            return None
        state = self.hass.states.get(entity_id)
        if state is None:
            return None
        try:
            return round(float(state.state), 1)
        except ValueError, TypeError:
            return None

    def _eval_sun_on_facade(self, condition: Condition, cover: CoverConfig) -> bool:
        """Evaluate sun_on_facade condition.

        Automatically considers indoor comfort temperature when a sensor is
        configured (per-cover > global fallback). In HEATING mode, returns
        False to let sunlight in and save heating energy.
        When a sensor is configured but unavailable, the last known comfort
        mode is held for COMFORT_SENSOR_GRACE_PERIOD; beyond that (or without
        a prior reading) returns False (wait for reliable data before acting).
        """
        facade_id = condition.params.get("facade") or cover.facade_id
        if not facade_id:
            return False

        facade = self.storage.facades.get(facade_id)
        if not facade:
            return False

        if not is_sun_on_facade(self.hass, facade):
            return False

        # Auto comfort check: shade in COOLING, optionally in NEUTRAL with solar trigger
        sensor_id = cover.indoor_temp_sensor or self.storage.indoor_temp_sensor
        if sensor_id:
            comfort_mode = self._get_comfort_mode(cover)
            if comfort_mode is None:
                _LOGGER.debug(
                    "[%s] sun_on_facade: sensor unavailable, deferring",
                    cover.entity_id,
                )
                return False
            if comfort_mode == ComfortMode.COOLING:
                return True
            if comfort_mode == ComfortMode.NEUTRAL and cover.preemptive_shading and self._check_solar_intensity():
                _LOGGER.debug(
                    "[%s] sun_on_facade: preemptive shading (solar above threshold)",
                    cover.entity_id,
                )
                return True
            _LOGGER.debug(
                "[%s] sun_on_facade: skipping shading (%s mode)",
                cover.entity_id,
                comfort_mode.value,
            )
            return False

        return True

    def _get_comfort_mode(self, cover: CoverConfig) -> ComfortMode | None:
        """Determine comfort mode from indoor temperature sensor.

        Applies hysteresis to prevent oscillation at threshold boundaries:
        - Exit HEATING only when temp >= comfort_min + hysteresis
        - Exit COOLING only when temp <= comfort_max - hysteresis

        When the sensor goes unavailable, the last known mode is held for
        COMFORT_SENSOR_GRACE_PERIOD so brief outages (e.g. Zigbee bridge
        restart) do not drop active rules. Returns None if no sensor is
        configured, or unavailable beyond the grace period.
        """
        sensor_id = cover.indoor_temp_sensor or self.storage.indoor_temp_sensor
        if not sensor_id:
            return None

        state = self.hass.states.get(sensor_id)
        try:
            temp = float(state.state) if state is not None else None
        except ValueError, TypeError:
            temp = None

        if temp is None:
            prev = self._last_comfort_mode.get(cover.entity_id)
            last_read = self._last_comfort_read.get(cover.entity_id)
            if prev is not None and last_read is not None and monotonic() - last_read < COMFORT_SENSOR_GRACE_PERIOD:
                _LOGGER.debug(
                    "[%s] Comfort sensor %s unavailable, holding last mode %s (grace period)",
                    cover.entity_id,
                    sensor_id,
                    prev.value,
                )
                return prev
            return None

        self._last_comfort_read[cover.entity_id] = monotonic()
        h = self.storage.comfort_hysteresis
        prev = self._last_comfort_mode.get(cover.entity_id)
        comfort_min = cover.comfort_temp_min if cover.comfort_temp_min is not None else self.storage.comfort_temp_min
        comfort_max = cover.comfort_temp_max if cover.comfort_temp_max is not None else self.storage.comfort_temp_max

        if comfort_min >= comfort_max:
            _LOGGER.warning("[%s] comfort_min (%.1f) >= comfort_max (%.1f)", cover.entity_id, comfort_min, comfort_max)
            return None

        # Hard boundaries first, then hysteresis in the transition bands.
        # On first evaluation (prev=None, e.g. after restart), use hard
        # boundaries only -- hysteresis should not bias towards COOLING or
        # HEATING when there is no prior mode to maintain.
        if temp >= comfort_max:
            mode = ComfortMode.COOLING
        elif temp <= comfort_min:
            mode = ComfortMode.HEATING
        elif prev == ComfortMode.HEATING and temp < comfort_min + h:
            mode = ComfortMode.HEATING
        elif prev == ComfortMode.COOLING and temp > comfort_max - h:
            mode = ComfortMode.COOLING
        else:
            mode = ComfortMode.NEUTRAL

        if mode != prev:
            _LOGGER.debug(
                "[%s] Comfort mode: %s -> %s (%.1f°, range %.1f-%.1f)",
                cover.entity_id,
                prev,
                mode.value,
                temp,
                comfort_min,
                comfort_max,
            )
        self._last_comfort_mode[cover.entity_id] = mode
        return mode

    def _check_solar_intensity(self, *, update_state: bool = True) -> bool:
        """Check if solar intensity exceeds threshold for preemptive shading.

        Applies solar_hysteresis as a deadband so a sensor drifting around the
        threshold does not drop sun_on_facade on every reading. The buffer is
        a separate setting because the sensor's unit is unknown (lx, W/m2),
        which rules out the degree-based global threshold_hysteresis.
        """
        sensor_id = self.storage.solar_sensor
        if not sensor_id:
            return False
        threshold = self.storage.solar_threshold
        if threshold <= 0:
            return False
        state = self.hass.states.get(sensor_id)
        if state is None or state.state in ("unavailable", "unknown"):
            return False
        try:
            value = float(state.state)
        except ValueError, TypeError:
            return False
        return self._threshold_with_hysteresis(
            sensor_id,
            value,
            float(threshold),
            above=True,
            update_state=update_state,
            hysteresis=self.storage.solar_hysteresis,
        )

    def _eval_sun_elevation(self, condition: Condition, *, above: bool) -> bool:
        """Evaluate sun elevation above/below threshold."""
        elev = condition.params.get("elevation")
        threshold = elev if elev is not None else condition.params.get("value", 0)
        position = get_sun_position(self.hass)
        if position is None:
            return False
        return position[1] > threshold if above else position[1] < threshold

    def _eval_temp_threshold(self, condition: Condition, *, above: bool, update_state: bool = True) -> bool:
        """Evaluate outdoor temperature above/below threshold.

        Applies a hysteresis deadband around the threshold so a sensor
        hovering at the boundary does not flip the rule on every reading:
        - above: turns true above threshold + h, false below threshold - h
        - below: mirrored

        On first evaluation (no prior state, e.g. after a restart) the hard
        boundary is used -- the band must not bias the initial reading in
        either direction, same as _get_comfort_mode().
        """
        sensor_id = condition.params.get("sensor") or self.storage.outdoor_temp_sensor
        temp_val = condition.params.get("temperature")
        threshold = temp_val if temp_val is not None else condition.params.get("value", 0)

        if not sensor_id:
            return False

        state = self.hass.states.get(sensor_id)
        if state is None:
            return False

        try:
            temp = float(state.state)
            threshold = float(threshold)
        except ValueError, TypeError:
            return False

        return self._threshold_with_hysteresis(
            sensor_id,
            temp,
            threshold,
            above=above,
            update_state=update_state,
        )

    def _threshold_with_hysteresis(
        self,
        sensor_id: str,
        value: float,
        threshold: float,
        *,
        above: bool,
        update_state: bool,
        hysteresis: float | None = None,
    ) -> bool:
        """Compare value against threshold with a hysteresis deadband.

        State is keyed by (sensor_id, threshold, above, h) so it survives rule
        edits and is shared by conditions that are truly identical. The buffer
        belongs in the key: the same entity may back both solar_sensor and a
        numeric_state condition on the same threshold but with different
        buffers, and a shared bool would let them overwrite each other.
        hysteresis=None falls back to the global setting (degrees) -- callers
        working in other units must pass their own value.
        """
        h = self.storage.threshold_hysteresis if hysteresis is None else hysteresis
        key = (sensor_id, threshold, above, h)
        prev = self._threshold_states.get(key)

        if prev is None or h <= 0:
            result = value > threshold if above else value < threshold
        elif above:
            result = value > (threshold - h) if prev else value > (threshold + h)
        else:
            result = value < (threshold + h) if prev else value < (threshold - h)

        if update_state:
            self._threshold_states[key] = result
        return result

    def _eval_time_between(self, condition: Condition, at: datetime | None = None) -> bool:
        """Evaluate time_between condition."""
        start_str = condition.params.get("start_time") or condition.params.get("start", "00:00")
        end_str = condition.params.get("end_time") or condition.params.get("end", "23:59")

        try:
            start_parts = start_str.split(":")
            end_parts = end_str.split(":")
            start_time = time(int(start_parts[0]), int(start_parts[1]))
            # End time includes seconds for full-minute coverage
            end_sec = int(end_parts[2]) if len(end_parts) > 2 else 59
            end_time = time(int(end_parts[0]), int(end_parts[1]), end_sec)
        except ValueError, IndexError:
            return False

        now = (at or dt_util.now()).time()

        # Same start and end means all day
        if start_time == end_time:
            return True

        if start_time <= end_time:
            return start_time <= now <= end_time
        else:
            return now >= start_time or now <= end_time

    def _eval_time_after_sun_event(self, condition: Condition, event_fn, at: datetime | None = None) -> bool:
        """Evaluate time after sunrise/sunset with offset."""
        try:
            offset_minutes = int(condition.params.get("offset", 0))
        except ValueError, TypeError:
            return False

        duration = self._sun_duration(condition)
        if duration:
            moment = at or dt_util.now()
            # A window can reach into the next day, or start before its own
            for shift in (-1, 0, 1):
                event_time = event_fn(self.hass, moment + timedelta(days=shift))
                if (
                    event_time is not None
                    and 0 <= moment.timestamp() - event_time - offset_minutes * 60 < duration * 60
                ):
                    return True
            return False

        event_time = event_fn(self.hass) if at is None else event_fn(self.hass, at)
        if event_time is None:
            return False

        target_time = event_time + (offset_minutes * 60)
        return (at or dt_util.now()).timestamp() >= target_time

    @staticmethod
    def _sun_duration(condition: Condition) -> int:
        """Minutes an "after sunrise/sunset" condition lasts, 0 = no limit."""
        try:
            return max(0, int(condition.params.get("duration") or 0))
        except ValueError, TypeError:
            return 0

    def _eval_time_before_sun_event(self, condition: Condition, event_fn, at: datetime | None = None) -> bool:
        """Evaluate time before sunrise/sunset with offset.

        Returns True while current time is strictly before the (event + offset)
        moment. Mirrors _eval_time_after_sun_event so that
        time_before_sunset offset=-60 means "until 60 min before sunset".
        """
        try:
            offset_minutes = int(condition.params.get("offset", 0))
        except ValueError, TypeError:
            return False

        event_time = event_fn(self.hass) if at is None else event_fn(self.hass, at)
        if event_time is None:
            return False

        target_time = event_time + (offset_minutes * 60)
        return (at or dt_util.now()).timestamp() < target_time

    def _eval_state_is(self, condition: Condition) -> bool:
        """Evaluate state_is condition."""
        entity_id = condition.params.get("entity_id") or condition.params.get("entity")
        expected_state = condition.params.get("state")

        if not entity_id or expected_state is None:
            return False

        state = self.hass.states.get(entity_id)
        if state is None:
            return False

        return state.state == str(expected_state)

    def _eval_numeric_state(self, condition: Condition, *, update_state: bool = True) -> bool:
        """Evaluate numeric_state condition.

        Compares any numeric entity (illuminance, humidity, power, price)
        against a value. Unlike temperature_above/below the deadband is not
        the global degree-based setting -- the sensor's unit is unknown, so
        the buffer comes from the condition itself (0 = off).
        """
        entity_id = condition.params.get("entity_id") or condition.params.get("entity")
        raw_value = condition.params.get("value")
        if not entity_id or raw_value is None:
            return False

        state = self.hass.states.get(entity_id)
        if state is None:
            return False

        try:
            current = float(state.state)
            threshold = float(raw_value)
            hysteresis = float(condition.params.get("hysteresis") or 0)
        except ValueError, TypeError:
            return False

        above = str(condition.params.get("operator", "above")) != "below"
        return self._threshold_with_hysteresis(
            entity_id,
            current,
            threshold,
            above=above,
            update_state=update_state,
            hysteresis=hysteresis,
        )

    def _eval_temp_comfort(self, condition: Condition, cover: CoverConfig) -> bool:
        """Evaluate temperature_comfort condition.

        Uses hysteresis-aware _get_comfort_mode() for consistent behavior.
        """
        mode_val = condition.params.get("mode", ComfortMode.COOLING.value)
        try:
            expected_mode = ComfortMode(str(mode_val))
        except ValueError:
            expected_mode = ComfortMode.COOLING

        current_mode = self._get_comfort_mode(cover)
        if current_mode is None:
            return False
        return current_mode == expected_mode

    def _eval_weather_is(self, condition: Condition) -> bool:
        """Evaluate weather_is condition.

        Checks if current weather matches expected conditions.
        Supports: sunny, cloudy, rainy, snowy, windy, clear
        """
        # Panel sends "weather" as string or list, legacy uses "states" list
        weather_val = condition.params.get("weather")
        if isinstance(weather_val, list):
            expected_states = weather_val
        elif weather_val:
            expected_states = [weather_val]
        else:
            expected_states = condition.params.get("states", [])
        if isinstance(expected_states, str):
            expected_states = [expected_states]

        weather_entity = condition.params.get("entity") or self.storage.weather_entity
        if not weather_entity:
            return False

        state = self.hass.states.get(weather_entity)
        if state is None:
            return False

        current_weather = state.state.lower()

        for raw_expected in expected_states:
            expected = raw_expected.lower()
            mapped = _WEATHER_MAP.get(expected, set())
            if current_weather in mapped or expected == current_weather:
                return True

        return False

    def _eval_day_of_week(self, condition: Condition, at: datetime | None = None) -> bool:
        """Evaluate day_of_week condition."""
        days = condition.params.get("days", [])
        if not days:
            return True  # No restriction = any day
        day_map = {"mon": 0, "tue": 1, "wed": 2, "thu": 3, "fri": 4, "sat": 5, "sun": 6}
        today = (at or dt_util.now()).weekday()
        return any(day_map.get(d.lower(), -1) == today for d in days)

    def _eval_workday(self, condition: Condition) -> bool:
        """Evaluate workday condition."""
        entity_id = condition.params.get("entity_id") or self.storage.workday_sensor
        if not entity_id:
            return False
        state = self.hass.states.get(entity_id)
        if state is None or state.state in ("unavailable", "unknown"):
            return False
        expected = condition.params.get("state") or "on"
        return state.state == expected
