"""Data models for Shutter Matic."""

from __future__ import annotations

import logging
from dataclasses import dataclass, field
from enum import StrEnum
from typing import Any

_LOGGER = logging.getLogger(__name__)


class CoverStatus(StrEnum):
    """Cover automation status."""

    AUTO = "auto"
    PAUSED = "paused"
    MANUAL = "manual"
    LOCKED = "locked"
    VENTING = "venting"
    WIND_PROTECTED = "wind_protected"


class ConditionType(StrEnum):
    """Rule condition types."""

    SUN_ON_FACADE = "sun_on_facade"
    SUN_ELEVATION_ABOVE = "sun_elevation_above"
    SUN_ELEVATION_BELOW = "sun_elevation_below"
    TEMPERATURE_ABOVE = "temperature_above"
    TEMPERATURE_BELOW = "temperature_below"
    TEMPERATURE_COMFORT = "temperature_comfort"
    TIME_BETWEEN = "time_between"
    TIME_AFTER_SUNRISE = "time_after_sunrise"
    TIME_AFTER_SUNSET = "time_after_sunset"
    TIME_BEFORE_SUNRISE = "time_before_sunrise"
    TIME_BEFORE_SUNSET = "time_before_sunset"
    STATE_IS = "state_is"
    NUMERIC_STATE = "numeric_state"
    WEATHER_IS = "weather_is"
    DAY_OF_WEEK = "day_of_week"
    WORKDAY = "workday"


class ComfortMode(StrEnum):
    """Temperature comfort mode result."""

    COOLING = "cooling"
    HEATING = "heating"
    NEUTRAL = "neutral"


@dataclass(slots=True)
class CoverTarget:
    """Target position and optional tilt for a cover."""

    position: int
    tilt_position: int | None = None
    rule_id: str | None = None
    rule_name: str | None = None


# The four sides of the house, turned with the house. "living" is the side of
# the living area, the thick line of the house in the panel.
HOUSE_SIDES = ("living", "right", "back", "left")
# Bearing of each side from the living area, clockwise (right and left as seen
# from outside, looking at the living area)
SIDE_OFFSETS = {"living": 0.0, "right": -90.0, "back": 180.0, "left": 90.0}
# The names the sides had before facades could follow the house
SIDE_DIRECTIONS = {"living": "south", "right": "east", "back": "north", "left": "west"}
LEGACY_DIRECTION_SIDES = {direction: side for side, direction in SIDE_DIRECTIONS.items()}


def side_azimuths(rotation: float, side: str, width: float) -> tuple[float, float]:
    """Start and end azimuth of a side of the house.

    The rotation is the offset of the living area from south, as the panel
    stores it: 0 = living area faces south, -23 = south-south-east.
    """
    bearing = rotation + 180.0 + SIDE_OFFSETS[side]
    return round((bearing - width / 2) % 360, 1), round((bearing + width / 2) % 360, 1)


@dataclass(slots=True)
class Facade:
    """Represents a building facade with sun exposure settings.

    A facade with a side follows that side of the house: its azimuths are
    computed from the house rotation. Without a side they are its own.
    """

    id: str
    name: str
    azimuth_start: float
    azimuth_end: float
    direction: str = "south"
    min_elevation: float = 0.0
    cover_ids: list[str] = field(default_factory=list)
    side: str = ""

    def to_dict(self) -> dict[str, Any]:
        """Convert to dictionary for storage."""
        return {
            "id": self.id,
            "name": self.name,
            "azimuth_start": self.azimuth_start,
            "azimuth_end": self.azimuth_end,
            "direction": self.direction,
            "side": self.side,
            "min_elevation": self.min_elevation,
            "cover_ids": self.cover_ids,
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Facade:
        """Create from dictionary."""
        return cls(
            id=data["id"],
            name=data["name"],
            azimuth_start=float(data["azimuth_start"]) % 360,
            azimuth_end=float(data["azimuth_end"]) % 360,
            direction=data.get("direction", "south"),
            min_elevation=float(data.get("min_elevation", 0.0)),
            cover_ids=list(data.get("cover_ids") or []),
            side=data.get("side") if data.get("side") in HOUSE_SIDES else "",
        )


@dataclass(slots=True)
class Condition:
    """Rule condition."""

    type: ConditionType
    params: dict[str, Any] = field(default_factory=dict)

    def to_dict(self) -> dict[str, Any]:
        """Convert to dictionary."""
        return {"type": self.type.value, "params": self.params}

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Condition:
        """Create from dictionary."""
        raw_params = data.get("params", {})
        if not isinstance(raw_params, dict):
            raise ValueError(f"params must be a dict, got {type(raw_params).__name__}")
        return cls(
            type=ConditionType(data["type"]),
            params=dict(raw_params),
        )


def _parse_cover_positions(raw: Any) -> dict[str, dict[str, int]]:
    """Keep only valid per-cover overrides (integers from 0 to 100)."""
    if not isinstance(raw, dict):
        return {}
    result: dict[str, dict[str, int]] = {}
    for entity_id, values in raw.items():
        if not isinstance(values, dict):
            continue
        entry = {
            key: value
            for key in ("position", "tilt_position")
            if type(value := values.get(key)) is int and 0 <= value <= 100
        }
        if entry:
            result[entity_id] = entry
    return result


# Button of a rule in the covers tab: none, run after checking the conditions of
# each cover, or run whatever the conditions say
SHORTCUT_MODES = ("none", "with_conditions", "without_conditions")


def parse_shortcut(value: Any) -> str:
    """Return a valid shortcut mode; the old on/off switch maps to the old behaviour."""
    if value is True:
        return "without_conditions"
    return value if isinstance(value, str) and value in SHORTCUT_MODES else "none"


@dataclass(slots=True)
class Rule:
    """Automation rule with conditions and action."""

    id: str
    name: str
    enabled: bool = True
    priority: int = 10
    condition_operator: str = "and"  # "and" or "or"
    facade_ids: list[str] = field(default_factory=list)
    cover_ids: list[str] = field(default_factory=list)
    conditions: list[Condition] = field(default_factory=list)
    target_position: int = 0
    target_tilt_position: int | None = None
    # Per-cover overrides: {entity_id: {"position": int, "tilt_position": int}}
    cover_positions: dict[str, dict[str, int]] = field(default_factory=dict)
    # Offer a "run now" button for this rule in the covers tab of the panel
    shortcut: str = "none"

    def to_dict(self) -> dict[str, Any]:
        """Convert to dictionary."""
        return {
            "id": self.id,
            "name": self.name,
            "enabled": self.enabled,
            "priority": self.priority,
            "condition_operator": self.condition_operator,
            "facade_ids": self.facade_ids,
            "cover_ids": self.cover_ids,
            "conditions": [c.to_dict() for c in self.conditions],
            "target_position": self.target_position,
            "target_tilt_position": self.target_tilt_position,
            "cover_positions": self.cover_positions,
            "shortcut": self.shortcut,
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Rule:
        """Create from dictionary."""
        conditions: list[Condition] = []
        for c in data.get("conditions", []):
            try:
                conditions.append(Condition.from_dict(c))
            except (ValueError, KeyError) as err:
                _LOGGER.warning("Skipping invalid condition in rule '%s': %s", data.get("name", "?"), err)
        operator = data.get("condition_operator", "and")
        return cls(
            id=data["id"],
            name=data["name"],
            enabled=data.get("enabled", True),
            priority=data.get("priority", 10),
            condition_operator=operator if operator in ("and", "or") else "and",
            facade_ids=list(data.get("facade_ids") or []),
            cover_ids=list(data.get("cover_ids") or []),
            conditions=conditions,
            target_position=data.get("target_position", 0),
            target_tilt_position=data.get("target_tilt_position"),
            cover_positions=_parse_cover_positions(data.get("cover_positions")),
            shortcut=parse_shortcut(data.get("shortcut")),
        )


@dataclass(slots=True)
class Scenario:
    """Automation scenario/mode."""

    id: str
    name: str
    icon: str = "mdi:home"
    rules_disabled: list[str] = field(default_factory=list)

    def to_dict(self) -> dict[str, Any]:
        """Convert to dictionary."""
        return {
            "id": self.id,
            "name": self.name,
            "icon": self.icon,
            "rules_disabled": self.rules_disabled,
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> Scenario:
        """Create from dictionary."""
        return cls(
            id=data["id"],
            name=data["name"],
            icon=data.get("icon", "mdi:home"),
            rules_disabled=list(data.get("rules_disabled") or []),
        )


@dataclass(slots=True)
class CoverConfig:
    """Configuration for a managed cover."""

    entity_id: str
    name: str
    facade_id: str | None = None
    auto_enabled: bool = True
    pause_duration: int | None = None
    status: CoverStatus = CoverStatus.AUTO
    pause_until: float | None = None
    lock_sensor: str | None = None
    lock_position: int | None = None
    vent_sensor: str | None = None
    vent_position: int | None = None
    inverted: bool = False
    supports_tilt: bool = False
    lock_tilt_position: int | None = None
    vent_tilt_position: int | None = None
    inverted_tilt: bool = False
    indoor_temp_sensor: str | None = None
    comfort_temp_min: float | None = None
    comfort_temp_max: float | None = None
    preemptive_shading: bool = True
    min_position_change: int | None = None
    min_time_between_changes: int | None = None
    last_position_change: float | None = None

    def to_dict(self) -> dict[str, Any]:
        """Convert to dictionary."""
        return {
            "entity_id": self.entity_id,
            "name": self.name,
            "facade_id": self.facade_id,
            "auto_enabled": self.auto_enabled,
            "pause_duration": self.pause_duration,
            "status": self.status.value,
            "pause_until": self.pause_until,
            "lock_sensor": self.lock_sensor,
            "lock_position": self.lock_position,
            "vent_sensor": self.vent_sensor,
            "vent_position": self.vent_position,
            "inverted": self.inverted,
            "supports_tilt": self.supports_tilt,
            "lock_tilt_position": self.lock_tilt_position,
            "vent_tilt_position": self.vent_tilt_position,
            "inverted_tilt": self.inverted_tilt,
            "indoor_temp_sensor": self.indoor_temp_sensor,
            "comfort_temp_min": self.comfort_temp_min,
            "comfort_temp_max": self.comfort_temp_max,
            "preemptive_shading": self.preemptive_shading,
            "min_position_change": self.min_position_change,
            "min_time_between_changes": self.min_time_between_changes,
            "last_position_change": self.last_position_change,
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> CoverConfig:
        """Create from dictionary."""
        status_val = data.get("status", CoverStatus.AUTO.value)
        try:
            if isinstance(status_val, CoverStatus):
                status = status_val
            elif isinstance(status_val, str):
                status = CoverStatus(status_val)
            else:
                status = CoverStatus.AUTO
        except ValueError:
            _LOGGER.warning(
                "Unknown cover status '%s' for '%s', defaulting to AUTO",
                status_val,
                data.get("entity_id", "?"),
            )
            status = CoverStatus.AUTO
        return cls(
            entity_id=data["entity_id"],
            name=data["name"],
            facade_id=data.get("facade_id"),
            auto_enabled=data.get("auto_enabled", True),
            pause_duration=data.get("pause_duration"),
            status=status,
            pause_until=data.get("pause_until"),
            lock_sensor=data.get("lock_sensor"),
            lock_position=data.get("lock_position"),
            vent_sensor=data.get("vent_sensor"),
            vent_position=data.get("vent_position"),
            inverted=data.get("inverted", False),
            supports_tilt=data.get("supports_tilt", False),
            lock_tilt_position=data.get("lock_tilt_position"),
            vent_tilt_position=data.get("vent_tilt_position"),
            inverted_tilt=data.get("inverted_tilt", False),
            indoor_temp_sensor=data.get("indoor_temp_sensor"),
            comfort_temp_min=data.get("comfort_temp_min"),
            comfort_temp_max=data.get("comfort_temp_max"),
            preemptive_shading=data.get("preemptive_shading", True),
            min_position_change=data.get("min_position_change"),
            min_time_between_changes=data.get("min_time_between_changes"),
            last_position_change=data.get("last_position_change"),
        )
