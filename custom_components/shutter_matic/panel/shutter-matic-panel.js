/**
 * Shutter Matic Config Panel
 * Home Assistant custom panel for intelligent cover/shutter automation.
 * Vanilla web component with Shadow DOM -- no external dependencies.
 */

/* ============================================================
 * Curated scenario icon choices (Material Design Icons)
 * ============================================================ */
const SCENARIO_ICON_CHOICES = [
  "mdi:home", "mdi:home-variant",
  "mdi:white-balance-sunny", "mdi:weather-sunny",
  "mdi:weather-night", "mdi:moon-waning-crescent",
  "mdi:weather-sunset", "mdi:weather-sunset-up",
  "mdi:snowflake", "mdi:weather-partly-cloudy",
  "mdi:airplane", "mdi:beach",
  "mdi:car", "mdi:office-building",
  "mdi:television", "mdi:movie-open",
  "mdi:gamepad-variant", "mdi:music",
  "mdi:sofa", "mdi:bed",
  "mdi:silverware-fork-knife", "mdi:coffee",
  "mdi:account-group", "mdi:party-popper",
  "mdi:sleep", "mdi:shield-home",
  "mdi:fire", "mdi:weather-windy",
  "mdi:gesture-tap", "mdi:cog",
  "mdi:star", "mdi:heart",
];

/* ============================================================
 * i18n translations
 * ============================================================ */
// Each language under its own name, so it can be found whatever the current one
const LANGUAGE_NAMES = { de: "Deutsch", en: "English", es: "Español", fr: "Français", it: "Italiano" };

const I18N = {
  en: {
    title: "Shutter Matic",
    version_link_title: "Open release notes on GitHub",
    update_badge_title: "Update available - open release notes on GitHub",
    tabs: { covers: "Covers", facades: "Facades", rules: "Rules", scenarios: "Scenarios", settings: "Settings", log: "Log" },
    nav_label: "Sections",
    loading: "Loading configuration...",
    error_load: "Failed to load configuration.",
    retry: "Retry",
    saved: "Saved",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    confirm_delete: "Really delete?",
    add: "Add",
    edit: "Edit",
    close: "Close",
    none: "None",
    enabled: "Enabled",
    active: "Active",
    activate: "Activate",
    name: "Name",
    // Covers
    cover_facade: "Facade",
    cover_facade_hint: "Determines which facade rules apply to this cover.",
    cover_status: "Status",
    cover_pause_duration: "Pause duration (min)",
    cover_pause_duration_hint: "How long automation pauses after manual operation. 0 = pause to next event (rule change). Empty = use global default.",
    cover_indoor_temp: "Indoor temperature sensor",
    cover_indoor_temp_hint: "Per-cover sensor for comfort mode. Overrides global sensor.",
    cover_lock_sensor: "Lock sensor",
    cover_lock_sensor_hint: "Window contact sensor. When open, cover moves to lock position (safety).",
    cover_lock_position: "Lock position",
    cover_lock_position_hint: "Target position when window is open. Empty = use global default.",
    cover_vent_sensor: "Vent sensor",
    cover_vent_sensor_hint: "Tilt contact sensor. When tilted, cover moves to vent position.",
    cover_vent_position: "Vent position",
    cover_vent_position_hint: "Target position when window is tilted. Empty = use global default.",
    cover_comfort_min: "Comfort temp min",
    cover_comfort_max: "Comfort temp max",
    cover_comfort_hint: "Per-room comfort range. Empty = use global values from settings.",
    cover_preemptive_shading: "Preemptive shading enabled",
    cover_preemptive_shading_hint: "When enabled, the global solar sensor can trigger shading inside the comfort zone. Disable for rooms where fast warm-up is desired (e.g. bathroom).",
    cover_inverted: "Inverted",
    cover_inverted_hint: "Enable if 100% means closed (reversed motor direction).",
    cover_lock_tilt: "Lock tilt position",
    cover_vent_tilt: "Vent tilt position",
    cover_inverted_tilt: "Inverted tilt",
    cover_min_pos_change: "Min. position change",
    cover_min_pos_change_hint: "Minimum position difference to trigger a move. Empty = use global default.",
    cover_min_time: "Min. time between changes (s)",
    cover_min_time_hint: "Minimum seconds between position changes. Empty = use global default.",
    cover_section_base: "General",
    cover_section_sensors: "Sensors",
    cover_section_advanced: "Advanced",
    cover_section_tilt: "Tilt",
    cover_auto_enabled: "Automation enabled",
    cover_temp: "Temp",
    cover_current_pos: "Current",
    cover_target_pos: "Target",
    cover_position: "Position",
    cover_position_target_label: "Target",
    cover_hysteresis_position: "Position change too small",
    cover_hysteresis_time: "Too soon since last change",
    cover_rule: "Rule",
    cover_no_rule: "–",
    cover_resume: "Resume",
    cover_goto_rule: "Open rule",
    cover_remove: "Remove cover",
    rule_next_event: "Next event",
    rule_next_active: "Active now",
    rule_next_if: "if",
    rule_next_or: "or",
    rule_next_scenario_off: "Off in the current scenario",
    cover_auto_switch: "Automation of this cover",
    cover_auto_off: "Automation off: no rule moves this cover. Lock, vent and wind protection stay active.",
    cover_sort_manual: "Manual",
    cover_drag: "Drag to move",
    cover_unsaved: "Unsaved changes: {n}",
    cover_no_changes: "No changes",
    cover_saving: "Saving…",
    cover_save_failed: "Not saved:",
    cover_discard: "Discard",
    cover_save_confirm: "Save these changes for {name}?",
    cover_save_ok: "Yes, save",
    rule_save_confirm: "Save the changes to the rule \"{name}\"?",
    scenario_save_confirm: "Save the changes to the scenario \"{name}\"?",
    facade_save_confirm: "Save the changes to the facade \"{name}\"?",
    settings_save_confirm: "Save these settings?",
    scenario_unsaved: "Unsaved changes",
    info_workday: "Workday",
    info_weekend: "Weekend",
    info_holiday: "Holiday",
    info_next_holiday: "next holiday {date}",
    info_workday_title: "Today according to the workday sensor, and the next holiday from Monday to Friday",
    cover_keep: "Keep this cover",
    cover_remove_pending: "This cover will be removed when you press Save.",
    cover_remove_confirm: "Remove {name} from Shutter Matic? Its settings will be lost.",
    cover_remove_ok: "Yes, remove",
    value_on: "on",
    value_off: "off",
    value_default: "default",
    cover_last_change: "Last change",
    cover_just_now: "just now",
    time_ago_min: "{n} min ago",
    time_ago_h: "{n} h ago",
    time_ago_h_m: "{h} h {m} min ago",
    show_hint: "Show hint",
    comfort_cooling: "Cooling",
    comfort_heating: "Heating",
    comfort_neutral: "Neutral",
    cover_add: "Add covers",
    // Facades
    facade_direction: "Side",
    facade_direction_hint: "Left and right are seen from outside the house, looking at the living area.",
    facade_azimuth_start: "Azimuth start",
    facade_azimuth_end: "Azimuth end",
    facade_azimuth_hint: "Real compass bearings where sun enters/exits this facade.",
    facade_min_elevation: "Min. elevation",
    facade_min_elevation_hint: "Minimum sun elevation for this facade to count as sun-exposed.",
    facade_covers: "Assigned covers",
    facade_add: "Add facade",
    facade_no_covers: "No covers assigned",
    facade_sun_active: "Sun on facade",
    facade_dir_north: "Back",
    facade_dir_east: "Right side",
    facade_dir_south: "Living area",
    facade_dir_west: "Left side",
    facade_facing: "Faces toward",
    facade_width: "Width",
    facade_width_hint: "How wide the facade is, in degrees. The sun counts as being on the facade while it is at most half of this value away from the direction the facade faces. Wider = the sun counts earlier and for longer.",
    facade_advanced: "Exact azimuth range",
    facade_range_text: "From {start}° to {end}° ({width}° wide).",
    facade_sun_today: "Today the sun is on this facade from {entry} to {exit}.",
    facade_sun_never: "Today the sun does not reach this facade.",
    house_sides_title: "Sides of the house",
    house_sides_hint: "Each side turns with the house. A facade set to a side of the house follows its range. Name and width can be changed here; a side without a name uses its default name. Left and right are seen from outside, looking at the living area.",
    facade_mode_side: "Side of the house",
    facade_mode_custom: "Custom orientation",
    facade_mode_side_note: "Follows the house: when you turn the house or change the width of the side in Settings > House, this facade follows.",
    facade_mode_custom_note: "Has its own compass direction and width, which do not change when the house is turned.",
    // Rules
    rule_priority: "Priority",
    rule_target_pos: "Target position",
    rule_target_pos_hint: "Cover position when this rule matches (0 = closed, 100 = fully open).",
    rule_target_tilt: "Target tilt position",
    rule_cover_positions: "Positions per cover",
    rule_cover_positions_hint: "Leave empty to use the target position of the rule.",
    rule_cover_positions_count: "with own position",
    rule_cover_pos_label: "Position",
    rule_cover_tilt_label: "Tilt",
    rule_operator: "Condition operator",
    rule_operator_hint: "AND = all conditions must match. OR = any condition is enough.",
    rule_operator_and: "AND (all must match)",
    rule_operator_or: "OR (any must match)",
    rule_operator_and_short: "AND",
    rule_operator_or_short: "OR",
    rule_conditions: "Conditions",
    rule_facades: "Facades",
    rule_covers: "Covers",
    rule_assignment_hint: "Limit this rule to specific facades/covers. Empty = applies to all covers.",
    rule_add: "Add rule",
    rule_new: "New rule",
    rule_run: "Run now",
    rule_shortcut: "Shortcut in Covers",
    rule_shortcut_none: "None",
    rule_shortcut_with: "With conditions",
    rule_shortcut_without: "Without conditions",
    rule_run_title_with: "Manual action with rule check: {name}",
    rule_run_title_without: "Manual action without rule check: {name}",
    rule_run_mode_with: "with rule check",
    rule_run_mode_without: "without rule check",
    rule_run_hint_with: "Moves the covers whose conditions are met now.",
    rule_run_hint_without: "Moves the covers whatever the conditions say.",
    rule_run_col_cover: "Cover",
    rule_run_col_result: "Result",
    cover_run_rules: "Run rule:",
    settings_slider_drag_only: "Move sliders by their knob only",
    settings_slider_drag_only_hint: "A tap or click elsewhere on a position slider does nothing, so a cover cannot be moved by accident.",
    rule_run_pause_timed: "Covers the automation would move elsewhere are paused for {minutes} min.",
    rule_run_pause_event: "Covers the automation would move elsewhere are paused to the next event.",
    rule_run_unsaved: "Unsaved changes are not included.",
    rule_run_skipped: "Not moved:",
    rule_run_failed: "The rule could not be run: ",
    rule_run_pause_own: "Covers the automation would move elsewhere are paused as after manual operation (some have their own pause duration).",
    rule_run_no_covers: "This rule has no cover to move.",
    rule_run_reason_wind: "wind protection",
    rule_run_reason_locked: "window open",
    rule_run_reason_automation_off: "automation off",
    rule_run_reason_unavailable: "unavailable",
    rule_run_reason_conditions: "conditions not met",
    rule_warn_matches_none: "No conditions and no facade or cover selected: automation never applies this rule.",
    rule_name_required: "Please enter a name for the rule.",
    rule_save_applies: "The rule takes effect right away and can move covers.",
    rule_warn_no_conditions: "No conditions: the rule applies at all times.",
    rule_warn_all_covers: "No facade or cover selected: the rule applies to all covers.",
    rule_duplicate: "Duplicate",
    rule_copy_suffix: "(copy)",
    rule_add_condition: "Add condition",
    rule_no_conditions: "No conditions",
    rule_reorder_hint: "Drag to reorder. Top rule wins when multiple rules match.",
    rule_drag_handle: "Drag to reorder",
    // Condition types
    cond_sun_on_facade: "Sun on facade",
    cond_sun_elevation_above: "Sun elevation above",
    cond_sun_elevation_below: "Sun elevation below",
    cond_temperature_above: "Outdoor temperature above",
    cond_temperature_below: "Outdoor temperature below",
    cond_temperature_comfort: "Temperature comfort",
    cond_time_between: "Time between",
    cond_time_after_sunrise: "Time after sunrise",
    cond_time_after_sunset: "Time after sunset",
    cond_time_before_sunrise: "Time before sunrise",
    cond_time_before_sunset: "Time before sunset",
    cond_state_is: "State is",
    cond_numeric_state: "Numeric value",
    cond_weather_is: "Weather is",
    cond_day_of_week: "Day of week",
    cond_workday: "Workday sensor",
    // Condition params
    param_elevation: "Elevation",
    param_temperature: "Temperature",
    param_start_time: "Start time",
    param_end_time: "End time",
    param_offset: "Offset (min)",
    param_entity_id: "Entity ID",
    param_entity_search: "Search name or entity ID…",
    param_state: "State",
    param_operator: "Comparison",
    param_value: "Value",
    param_hysteresis: "Buffer",
    opt_above: "above",
    opt_below: "below",
    param_weather: "Weather condition",
    param_mode: "Mode",
    param_days: "Days",
    param_select_type: "Select condition type",
    cond_preview_active: "applies",
    cond_preview_inactive: "doesn't apply",
    cond_preview_context: "context-dependent",
    day_mon: "Mon", day_tue: "Tue", day_wed: "Wed", day_thu: "Thu", day_fri: "Fri", day_sat: "Sat", day_sun: "Sun",
    opt_on: "On (workday)", opt_off: "Off (non-workday)",
    opt_cooling: "Cooling", opt_heating: "Heating",
    // Scenarios
    scenario_add: "Add scenario",
    scenario_icon: "Icon",
    scenario_icon_custom: "Custom MDI icon",
    scenario_icon_custom_hint: "Enter any Material Design Icon name (e.g. mdi:lightbulb). See materialdesignicons.com for the full list.",
    scenario_no_rules: "No rules configured",
    // Settings
    settings_outdoor_temp: "Outdoor temperature sensor",
    settings_outdoor_temp_short: "Outdoor:",
    settings_outdoor_temp_hint: "Used for temperature-based rule conditions (temperature above/below).",
    settings_indoor_temp: "Indoor temperature sensor (global)",
    settings_indoor_temp_hint: "Fallback for covers without their own indoor sensor. Used for comfort mode and shading decisions.",
    settings_weather: "Weather entity",
    settings_weather_hint: "Used for weather-based rule conditions (e.g. only shade when sunny).",
    settings_comfort_min: "Comfort temp min",
    settings_comfort_max: "Comfort temp max",
    settings_comfort_hint: "Defines the comfort range. Below min = heating mode (shading off, use solar heat). Above max = cooling mode (shading active). Between = neutral (keep current position).",
    settings_comfort_hysteresis: "Hysteresis",
    settings_comfort_hysteresis_hint: "Temperature buffer at comfort boundaries to prevent oscillation between modes (e.g. 1.0 = mode only changes 1 degree past threshold).",
    settings_threshold_hysteresis: "Threshold buffer",
    settings_threshold_hysteresis_hint: "Deadband for the rule conditions \"temperature above/below\". A condition turns true only above threshold + buffer and false only below threshold - buffer, so an outdoor sensor lingering at the threshold no longer flips the rule with every reading. 0 disables the buffer.",
    settings_house_rotation: "Living area orientation (degrees)",
    settings_house_rotation_hint: "Compass direction the living area faces, the side of the house drawn with the thick line (0 = north, 90 = east, 180 = south, 270 = west). Facades set to a side of the house follow it. Drag the house in the compass, hold Shift to snap to 45°.",
    settings_house_rotation_reset: "Reset",
    settings_section_general: "General",
    settings_accent_color: "Accent colour",
    settings_accent_color_hint: "Colour of sliders, switches, buttons, tabs and links in this panel. Status colours stay as they are.",
    settings_accent_theme: "Theme colour",
    settings_background: "Background",
    settings_background_hint: "Grey background of this panel, with light text. Theme follows Home Assistant.",
    settings_background_theme: "Theme",
    settings_background_grey: "Grey",
    settings_slider_step: "Sliders resolution (%)",
    settings_slider_step_hint: "Step of the position sliders in the Covers tab, from 1 to 25. 0% and 100% can always be selected.",
    settings_section_house: "House",
    settings_section_facades: "Facades",
    param_duration: "Duration (min)",
    param_unlimited: "no limit",
    cond_window: "Next window: {start} – {end}",
    cond_window_from: "Next start: {start}",
    settings_section_sensors: "Sensors",
    settings_section_comfort: "Comfort",
    settings_section_automation: "Automation",
    settings_pause_duration: "Default pause duration (min)",
    settings_pause_duration_hint: "How long automation pauses after manual cover operation. 0 = pause to next event (rule change). Can be overridden per cover.",
    settings_lock_position: "Default lock position",
    settings_lock_position_hint: "Target position when window is open (100 = fully open). Can be overridden per cover.",
    settings_lock_tilt_position: "Default lock tilt",
    settings_lock_tilt_position_hint: "Tilt position when window is open. Leave empty to skip tilt control.",
    settings_vent_position: "Default vent position",
    settings_vent_position_hint: "Target position when window is tilted (e.g. 30 for ventilation gap). Can be overridden per cover.",
    settings_vent_tilt_position: "Default vent tilt",
    settings_vent_tilt_position_hint: "Tilt position when window is tilted. Leave empty to skip tilt control.",
    settings_min_position_change: "Default min. position change (%)",
    settings_min_position_change_hint: "Minimum position difference in percent to trigger a move. Can be overridden per cover.",
    settings_min_time: "Default min. time between changes (s)",
    settings_min_time_hint: "Minimum seconds between position changes (motor protection). Can be overridden per cover.",
    settings_command_stagger: "Command stagger delay (s)",
    settings_command_stagger_hint: "Delay in seconds between commands when multiple covers move simultaneously. Recommended 0.3-0.5 for radio-based systems (Z-Wave, Zigbee). 0 = no delay.",
    settings_logbook_enabled: "Write logbook entries",
    settings_logbook_enabled_hint: "Record cover movements, lock/unlock, pause/resume and wind protection in Home Assistant's logbook.",
    settings_update_check_enabled: "Check for updates",
    settings_update_check_enabled_hint: "When the panel opens, query the public GitHub API once for the latest release and show an update hint. Disable to prevent any outbound request to GitHub.",
    settings_current_value: "Current",
    settings_validation_min_max: "Min must be less than max",
    settings_workday_sensor: "Workday sensor",
    settings_workday_hint: "Binary sensor for workday detection (e.g. HA Workday integration). Used by the 'workday' condition type in rules.",
    settings_section_wind: "Wind protection",
    settings_wind_hint: "Safety feature: raises all covers when wind speed exceeds the threshold. Deactivates when speed drops below threshold minus hysteresis.",
    settings_wind_sensor: "Wind speed sensor",
    settings_wind_threshold: "Threshold (activation)",
    settings_wind_hysteresis: "Hysteresis (deactivation difference)",
    settings_section_solar: "Preemptive shading",
    settings_solar_hint: "Sensor for solar radiation (e.g. PV power in W, solar irradiance in W/m\u00B2, or illuminance in lux). When the threshold is exceeded, shading starts within the comfort zone.",
    settings_solar_sensor: "Solar intensity sensor",
    settings_solar_threshold: "Solar intensity threshold",
    settings_solar_threshold_hint: "Shading starts within the comfort zone when this value is exceeded.",
    settings_solar_hysteresis: "Threshold buffer",
    settings_solar_hysteresis_hint: "Deadband in the sensor's own unit. Shading starts above threshold + buffer and stops only below threshold - buffer, so a sensor drifting around the threshold does not toggle shading on every reading. 0 disables the buffer.",
    settings_solar_short: "Solar:",
    status_auto: "Auto",
    status_paused: "Paused",
    pause_next_event: "to next event",
    cover_sort: "Sort by",
    cover_sort_reverse: "Reverse order",
    cover_current_rule: "Now",
    cover_next_rule: "Next",
    cover_waiting_rule: "Or",
    cover_waiting_when: "when",
    forecast_tomorrow: "tomorrow",
    forecast_hint: "Time expected from clock, sun and workday calendar, if the other conditions stay as they are now.",
    forecast_calendar_missing: "Holidays not considered: no Workday calendar for a workday condition.",
    cover_slider_hint: "Moving a cover here counts as manual operation and pauses its automation.",
    status_manual: "Manual",
    status_locked: "Locked",
    status_venting: "Venting",
    status_wind_protected: "Wind protected",
    weather_sunny: "Sunny",
    weather_cloudy: "Cloudy",
    weather_partlycloudy: "Partly cloudy",
    weather_rainy: "Rainy",
    weather_pouring: "Heavy rain",
    weather_snowy: "Snowy",
    weather_snowy_rainy: "Sleet",
    weather_windy: "Windy",
    weather_windy_variant: "Windy & cloudy",
    weather_fog: "Foggy",
    weather_hail: "Hail",
    weather_lightning: "Lightning",
    weather_lightning_rainy: "Thunderstorm",
    weather_exceptional: "Severe weather",
    weather_clear_night: "Clear night",
    weather_unknown: "Unknown",
    info_sun_title: "Sun position (azimuth / elevation)",
    info_outdoor_title: "Outdoor temperature",
    info_solar_title: "Solar intensity",
    info_solar_exceeded_title: "Solar above threshold - preemptive shading active",
    rule_active_for: "Active for",
    rule_covers_count: "cover(s)",
    rule_inactive: "Not matching",
    master_enabled: "Automation",
    master_enabled_hint: "Lock and vent protection remain active even when automation is disabled.",
    log_time: "Time",
    log_event: "Event",
    log_cover: "Cover",
    log_message: "Details",
    log_type_position: "Position",
    log_type_status: "Status",
    log_type_rule: "Rule",
    log_type_wind: "Wind",
    log_loading: "Loading log...",
    log_empty: "No log entries in the last 3 days.",
    log_filter_all: "All",
    log_clear: "Clear log",
    log_clear_confirm: "Delete all log entries?",
    settings_section_backup: "Backup",
    settings_backup_hint: "Export the complete configuration as a JSON file. Import replaces all settings, covers, facades, rules, and scenarios.",
    settings_export: "Export configuration",
    settings_import: "Import configuration",
    settings_import_confirm: "This will replace the entire configuration. Continue?",
    settings_import_success: "Configuration imported successfully.",
    settings_import_error: "Import failed",
    settings_export_error: "Export failed",
    settings_language: "Language",
    settings_language_hint: "Language of this panel. Automatic follows the Home Assistant language.",
    settings_language_auto: "Automatic (as Home Assistant)",
  },
  de: {
    title: "Shutter Matic",
    version_link_title: "Release Notes auf GitHub öffnen",
    update_badge_title: "Update verfügbar – Release Notes auf GitHub öffnen",
    tabs: { covers: "Behänge", facades: "Fassaden", rules: "Regeln", scenarios: "Szenarien", settings: "Einstellungen", log: "Protokoll" },
    nav_label: "Bereiche",
    loading: "Konfiguration wird geladen...",
    error_load: "Konfiguration konnte nicht geladen werden.",
    retry: "Erneut versuchen",
    saved: "Gespeichert",
    save: "Speichern",
    cancel: "Abbrechen",
    delete: "Löschen",
    confirm_delete: "Wirklich löschen?",
    add: "Hinzufügen",
    edit: "Bearbeiten",
    close: "Schließen",
    none: "Keine",
    enabled: "Aktiviert",
    active: "Aktiv",
    activate: "Aktivieren",
    name: "Name",
    cover_facade: "Fassade",
    cover_facade_hint: "Bestimmt, welche Fassadenregeln für diesen Behang gelten.",
    cover_status: "Status",
    cover_pause_duration: "Pausendauer (Min.)",
    cover_pause_duration_hint: "Wie lange die Automatik nach manueller Bedienung pausiert. 0 = Pause bis zum nächsten Ereignis (Regelwechsel). Leer = globaler Standard.",
    cover_indoor_temp: "Innentemperatur-Sensor",
    cover_indoor_temp_hint: "Sensor für den Komfortmodus dieses Behangs. Überschreibt den globalen Sensor.",
    cover_lock_sensor: "Sperr-Sensor",
    cover_lock_sensor_hint: "Fensterkontakt. Bei geöffnetem Fenster fährt der Behang auf Sperrposition (Sicherheit).",
    cover_lock_position: "Sperrposition",
    cover_lock_position_hint: "Zielposition bei geöffnetem Fenster. Leer = globaler Standard.",
    cover_vent_sensor: "Lüftungssensor",
    cover_vent_sensor_hint: "Kippkontakt. Bei gekipptem Fenster fährt der Behang auf Lüftungsposition.",
    cover_vent_position: "Lüftungsposition",
    cover_vent_position_hint: "Zielposition bei gekipptem Fenster. Leer = globaler Standard.",
    cover_comfort_min: "Komfort-Temp. min",
    cover_comfort_max: "Komfort-Temp. max",
    cover_comfort_hint: "Komfortbereich pro Raum. Leer = globale Werte aus Einstellungen.",
    cover_preemptive_shading: "Präventive Beschattung aktiv",
    cover_preemptive_shading_hint: "Wenn aktiv, kann der globale Solarsensor innerhalb der Komfortzone beschatten. Für Räume deaktivieren, in denen die Komforttemperatur schnell erreicht werden soll (z. B. Bad).",
    cover_inverted: "Invertiert",
    cover_inverted_hint: "Aktivieren, wenn 100 % geschlossen bedeutet (umgekehrte Motorrichtung).",
    cover_lock_tilt: "Sperr-Tiltposition",
    cover_vent_tilt: "Lüftungs-Tiltposition",
    cover_inverted_tilt: "Invertierter Tilt",
    cover_min_pos_change: "Min. Positionsänderung",
    cover_min_pos_change_hint: "Mindestabweichung für eine Fahrt. Leer = globaler Standard.",
    cover_min_time: "Min. Zeit zwischen Änderungen (s)",
    cover_min_time_hint: "Mindestabstand in Sekunden zwischen Positionsänderungen. Leer = globaler Standard.",
    cover_section_base: "Allgemein",
    cover_section_sensors: "Sensoren",
    cover_section_advanced: "Erweitert",
    cover_section_tilt: "Tilt",
    cover_auto_enabled: "Automatik aktiviert",
    cover_temp: "Temp",
    cover_current_pos: "Ist",
    cover_target_pos: "Soll",
    cover_position: "Position",
    cover_position_target_label: "Soll",
    cover_hysteresis_position: "Positionsänderung zu gering",
    cover_hysteresis_time: "Zu kurz seit letzter Änderung",
    cover_rule: "Regel",
    cover_no_rule: "–",
    cover_resume: "Fortsetzen",
    cover_goto_rule: "Regel öffnen",
    cover_remove: "Behang entfernen",
    rule_next_event: "Nächstes Ereignis",
    rule_next_active: "Jetzt aktiv",
    rule_next_if: "falls",
    rule_next_or: "oder",
    rule_next_scenario_off: "Im aktuellen Szenario aus",
    cover_auto_switch: "Automatik dieses Behangs",
    cover_auto_off: "Automatik aus: keine Regel bewegt diesen Behang. Aussperr-, Lüftungs- und Windschutz bleiben aktiv.",
    cover_sort_manual: "Manuell",
    cover_drag: "Zum Verschieben ziehen",
    cover_unsaved: "Nicht gespeicherte Änderungen: {n}",
    cover_no_changes: "Keine Änderungen",
    cover_saving: "Speichern…",
    cover_save_failed: "Nicht gespeichert:",
    cover_discard: "Verwerfen",
    cover_save_confirm: "Diese Änderungen für {name} speichern?",
    cover_save_ok: "Ja, speichern",
    rule_save_confirm: "Änderungen an der Regel „{name}“ speichern?",
    scenario_save_confirm: "Änderungen am Szenario „{name}“ speichern?",
    facade_save_confirm: "Änderungen an der Fassade „{name}“ speichern?",
    settings_save_confirm: "Diese Einstellungen speichern?",
    scenario_unsaved: "Ungespeicherte Änderungen",
    info_workday: "Arbeitstag",
    info_weekend: "Wochenende",
    info_holiday: "Feiertag",
    info_next_holiday: "nächster Feiertag {date}",
    info_workday_title: "Heute laut Arbeitstag-Sensor und der nächste Feiertag von Montag bis Freitag",
    cover_keep: "Behang behalten",
    cover_remove_pending: "Dieser Behang wird beim Speichern entfernt.",
    cover_remove_confirm: "{name} aus Shutter Matic entfernen? Die Einstellungen gehen verloren.",
    cover_remove_ok: "Ja, entfernen",
    value_on: "ein",
    value_off: "aus",
    value_default: "Standard",
    cover_last_change: "Letzte Änderung",
    cover_just_now: "gerade eben",
    time_ago_min: "vor {n} Min.",
    time_ago_h: "vor {n} Std.",
    time_ago_h_m: "vor {h} Std. {m} Min.",
    show_hint: "Hilfe anzeigen",
    comfort_cooling: "Kühlen",
    comfort_heating: "Heizen",
    comfort_neutral: "Neutral",
    cover_add: "Behänge hinzufügen",
    facade_direction: "Seite",
    facade_direction_hint: "Links und rechts gelten von außen gesehen, mit Blick auf den Wohnbereich.",
    facade_azimuth_start: "Azimut Start",
    facade_azimuth_end: "Azimut Ende",
    facade_azimuth_hint: "Echte Kompasspeilungen, an denen die Sonne die Fassade erreicht/verlässt.",
    facade_min_elevation: "Min. Elevation",
    facade_min_elevation_hint: "Minimale Sonnenhöhe, damit diese Fassade als besonnt gilt.",
    facade_covers: "Zugewiesene Behänge",
    facade_add: "Fassade hinzufügen",
    facade_no_covers: "Keine Behänge zugewiesen",
    facade_sun_active: "Sonne auf Fassade",
    facade_dir_north: "Rückseite",
    facade_dir_east: "Rechte Seite",
    facade_dir_south: "Wohnbereich",
    facade_dir_west: "Linke Seite",
    facade_facing: "Ausgerichtet nach",
    facade_width: "Breite",
    facade_width_hint: "Wie breit die Fassade ist, in Grad. Die Sonne zählt als auf der Fassade, solange sie höchstens die Hälfte dieses Werts von der Ausrichtung der Fassade abweicht. Breiter = die Sonne zählt früher und länger.",
    facade_advanced: "Genauer Azimutbereich",
    facade_range_text: "Von {start}° bis {end}° ({width}° breit).",
    facade_sun_today: "Heute scheint die Sonne von {entry} bis {exit} auf diese Fassade.",
    facade_sun_never: "Heute erreicht die Sonne diese Fassade nicht.",
    house_sides_title: "Seiten des Hauses",
    house_sides_hint: "Jede Seite dreht sich mit dem Haus. Eine Fassade, die einer Seite des Hauses zugeordnet ist, folgt deren Bereich. Name und Breite lassen sich hier ändern; eine Seite ohne Namen behält ihren Standardnamen. Links und rechts gelten von außen gesehen, mit Blick auf den Wohnbereich.",
    facade_mode_side: "Seite des Hauses",
    facade_mode_custom: "Eigene Ausrichtung",
    facade_mode_side_note: "Folgt dem Haus: Wenn du das Haus drehst oder die Breite der Seite unter Einstellungen > Haus änderst, folgt diese Fassade.",
    facade_mode_custom_note: "Hat eine eigene Himmelsrichtung und Breite, die sich beim Drehen des Hauses nicht ändern.",
    rule_priority: "Priorität",
    rule_target_pos: "Zielposition",
    rule_target_pos_hint: "Position bei Regelübereinstimmung (0 = geschlossen, 100 = offen).",
    rule_target_tilt: "Ziel-Tiltposition",
    rule_cover_positions: "Positionen pro Behang",
    rule_cover_positions_hint: "Leer lassen, um die Zielposition der Regel zu verwenden.",
    rule_cover_positions_count: "mit eigener Position",
    rule_cover_pos_label: "Position",
    rule_cover_tilt_label: "Neigung",
    rule_operator: "Bedingungsoperator",
    rule_operator_hint: "UND = alle Bedingungen müssen zutreffen. ODER = eine reicht.",
    rule_operator_and: "UND (alle müssen zutreffen)",
    rule_operator_or: "ODER (eine muss zutreffen)",
    rule_operator_and_short: "UND",
    rule_operator_or_short: "ODER",
    rule_conditions: "Bedingungen",
    rule_facades: "Fassaden",
    rule_covers: "Behänge",
    rule_assignment_hint: "Regel auf bestimmte Fassaden/Behänge beschränken. Leer = gilt für alle.",
    rule_add: "Regel hinzufügen",
    rule_new: "Neue Regel",
    rule_run: "Jetzt ausführen",
    rule_shortcut: "Verknüpfung in Rollläden",
    rule_shortcut_none: "Keine",
    rule_shortcut_with: "Mit Bedingungen",
    rule_shortcut_without: "Ohne Bedingungen",
    rule_run_title_with: "Manuelle Aktion mit Regelprüfung: {name}",
    rule_run_title_without: "Manuelle Aktion ohne Regelprüfung: {name}",
    rule_run_mode_with: "mit Regelprüfung",
    rule_run_mode_without: "ohne Regelprüfung",
    rule_run_hint_with: "Fährt die Rollläden, deren Bedingungen jetzt erfüllt sind.",
    rule_run_hint_without: "Fährt die Rollläden, egal was die Bedingungen sagen.",
    rule_run_col_cover: "Rollladen",
    rule_run_col_result: "Ergebnis",
    cover_run_rules: "Regel ausführen:",
    settings_slider_drag_only: "Regler nur am Knopf verschieben",
    settings_slider_drag_only_hint: "Ein Tippen oder Klicken an anderer Stelle des Positionsreglers bewirkt nichts, so fährt kein Rollladen aus Versehen.",
    rule_run_pause_timed: "Rollläden, die die Automatik anders stellen würde, pausieren {minutes} Min.",
    rule_run_pause_event: "Rollläden, die die Automatik anders stellen würde, pausieren bis zum nächsten Ereignis.",
    rule_run_unsaved: "Nicht gespeicherte Änderungen zählen nicht.",
    rule_run_skipped: "Nicht gefahren:",
    rule_run_failed: "Die Regel konnte nicht ausgeführt werden: ",
    rule_run_pause_own: "Rollläden, die die Automatik anders stellen würde, pausieren wie nach manueller Bedienung (einige mit eigener Dauer).",
    rule_run_no_covers: "Diese Regel hat keinen Rollladen zum Fahren.",
    rule_run_reason_wind: "Windschutz",
    rule_run_reason_locked: "Fenster offen",
    rule_run_reason_automation_off: "Automatik aus",
    rule_run_reason_unavailable: "nicht verfügbar",
    rule_run_reason_conditions: "Bedingungen nicht erfüllt",
    rule_warn_matches_none: "Keine Bedingungen und weder Fassade noch Rollladen gewählt: Die Automatik wendet diese Regel nie an.",
    rule_name_required: "Bitte einen Namen für die Regel eingeben.",
    rule_save_applies: "Die Regel gilt sofort und kann Rollläden bewegen.",
    rule_warn_no_conditions: "Keine Bedingungen: Die Regel gilt immer.",
    rule_warn_all_covers: "Keine Fassade und kein Rollladen gewählt: Die Regel gilt für alle Rollläden.",
    rule_duplicate: "Duplizieren",
    rule_copy_suffix: "(Kopie)",
    rule_add_condition: "Bedingung hinzufügen",
    rule_no_conditions: "Keine Bedingungen",
    rule_reorder_hint: "Ziehen zum Sortieren. Obere Regel gewinnt bei Überschneidung.",
    rule_drag_handle: "Ziehen zum Sortieren",
    cond_sun_on_facade: "Sonne auf Fassade",
    cond_sun_elevation_above: "Sonnenhöhe über",
    cond_sun_elevation_below: "Sonnenhöhe unter",
    cond_temperature_above: "Außentemperatur über",
    cond_temperature_below: "Außentemperatur unter",
    cond_temperature_comfort: "Temperatur Komfort",
    cond_time_between: "Zeit zwischen",
    cond_time_after_sunrise: "Zeit nach Sonnenaufgang",
    cond_time_after_sunset: "Zeit nach Sonnenuntergang",
    cond_time_before_sunrise: "Zeit vor Sonnenaufgang",
    cond_time_before_sunset: "Zeit vor Sonnenuntergang",
    cond_state_is: "Status ist",
    cond_numeric_state: "Zahlenwert",
    cond_weather_is: "Wetter ist",
    cond_day_of_week: "Wochentag",
    cond_workday: "Arbeitstag-Sensor",
    param_elevation: "Elevation",
    param_temperature: "Temperatur",
    param_start_time: "Startzeit",
    param_end_time: "Endzeit",
    param_offset: "Offset (Min.)",
    param_entity_id: "Entity-ID",
    param_entity_search: "Name oder Entity-ID suchen…",
    param_state: "Status",
    param_operator: "Vergleich",
    param_value: "Wert",
    param_hysteresis: "Puffer",
    opt_above: "über",
    opt_below: "unter",
    param_weather: "Wetterbedingung",
    param_mode: "Modus",
    param_days: "Tage",
    param_select_type: "Bedingungstyp wählen",
    cond_preview_active: "greift",
    cond_preview_inactive: "greift nicht",
    cond_preview_context: "kontextabhängig",
    day_mon: "Mo", day_tue: "Di", day_wed: "Mi", day_thu: "Do", day_fri: "Fr", day_sat: "Sa", day_sun: "So",
    opt_on: "An (Arbeitstag)", opt_off: "Aus (kein Arbeitstag)",
    opt_cooling: "Kühlung", opt_heating: "Heizung",
    scenario_add: "Szenario hinzufügen",
    scenario_icon: "Icon",
    scenario_icon_custom: "Eigenes MDI-Icon",
    scenario_icon_custom_hint: "Beliebigen Material-Design-Icon-Namen eingeben (z. B. mdi:lightbulb). Vollständige Liste auf materialdesignicons.com.",
    scenario_no_rules: "Keine Regeln konfiguriert",
    settings_outdoor_temp: "Außentemperatur-Sensor",
    settings_outdoor_temp_short: "Außen:",
    settings_outdoor_temp_hint: "Wird für temperaturbasierte Regelbedingungen verwendet (Außentemperatur über/unter).",
    settings_indoor_temp: "Innentemperatur-Sensor (global)",
    settings_indoor_temp_hint: "Fallback für Behänge ohne eigenen Innensensor. Wird für Komfortmodus und Beschattungsentscheidungen verwendet.",
    settings_weather: "Wetter-Entität",
    settings_weather_hint: "Wird für wetterbasierte Regelbedingungen verwendet (z. B. nur beschatten bei Sonne).",
    settings_comfort_min: "Komfort-Temp. min",
    settings_comfort_max: "Komfort-Temp. max",
    settings_comfort_hint: "Definiert den Komfortbereich. Unter min = Heizmodus (keine Beschattung, Sonnenwärme nutzen). Über max = Kühlmodus (Beschattung aktiv). Dazwischen = Neutral (Position beibehalten).",
    settings_comfort_hysteresis: "Hysterese",
    settings_comfort_hysteresis_hint: "Temperaturpuffer an Komfortgrenzen, um Pendeln zwischen Modi zu verhindern (z. B. 1,0 = Moduswechsel erst 1 Grad jenseits des Schwellwerts).",
    settings_threshold_hysteresis: "Schwellwert-Puffer",
    settings_threshold_hysteresis_hint: "Totband für die Regelbedingungen \"Temperatur über/unter\". Eine Bedingung wird erst oberhalb von Schwelle + Puffer wahr und erst unterhalb von Schwelle - Puffer falsch. So kippt eine Regel nicht mehr bei jedem Messwert, wenn der Außensensor an der Schwelle verweilt. 0 schaltet den Puffer ab.",
    settings_house_rotation: "Ausrichtung des Wohnbereichs (Grad)",
    settings_house_rotation_hint: "Himmelsrichtung, in die der Wohnbereich zeigt, die Seite des Hauses mit dem dicken Strich (0 = Nord, 90 = Ost, 180 = Süd, 270 = West). Fassaden, die einer Seite des Hauses zugeordnet sind, folgen ihr. Haus im Kompass ziehen, mit Shift auf 45° einrasten.",
    settings_house_rotation_reset: "Zurücksetzen",
    settings_section_general: "Allgemein",
    settings_accent_color: "Akzentfarbe",
    settings_accent_color_hint: "Farbe der Regler, Schalter, Tasten, Tabs und Links in diesem Panel. Statusfarben bleiben unverändert.",
    settings_accent_theme: "Farbe des Designs",
    settings_background: "Hintergrund",
    settings_background_hint: "Grauer Hintergrund dieses Panels mit heller Schrift. Design folgt Home Assistant.",
    settings_background_theme: "Design",
    settings_background_grey: "Grau",
    settings_slider_step: "Schrittweite der Regler (%)",
    settings_slider_step_hint: "Schrittweite der Positionsregler im Tab Rollläden, von 1 bis 25. 0 % und 100 % sind immer wählbar.",
    settings_section_house: "Haus",
    settings_section_facades: "Fassaden",
    param_duration: "Dauer (Min.)",
    param_unlimited: "unbegrenzt",
    cond_window: "Nächstes Fenster: {start} – {end}",
    cond_window_from: "Nächster Beginn: {start}",
    settings_section_sensors: "Sensoren",
    settings_section_comfort: "Komfort",
    settings_section_automation: "Automatik",
    settings_pause_duration: "Standard-Pausendauer (Min.)",
    settings_pause_duration_hint: "Wie lange die Automatik nach manueller Bedienung pausiert. 0 = Pause bis zum nächsten Ereignis (Regelwechsel). Kann pro Behang überschrieben werden.",
    settings_lock_position: "Standard-Sperrposition",
    settings_lock_position_hint: "Zielposition bei geöffnetem Fenster (100 = offen). Kann pro Behang überschrieben werden.",
    settings_lock_tilt_position: "Standard-Sperr-Lamelle",
    settings_lock_tilt_position_hint: "Lamellenposition bei geöffnetem Fenster. Leer lassen = keine Lamellensteuerung.",
    settings_vent_position: "Standard-Lüftungsposition",
    settings_vent_position_hint: "Zielposition bei gekipptem Fenster (z. B. 30). Kann pro Behang überschrieben werden.",
    settings_vent_tilt_position: "Standard-Lüftungs-Lamelle",
    settings_vent_tilt_position_hint: "Lamellenposition bei gekipptem Fenster. Leer lassen = keine Lamellensteuerung.",
    settings_min_position_change: "Standard min. Positionsänderung (%)",
    settings_min_position_change_hint: "Mindestabweichung in Prozent für eine Fahrt. Kann pro Behang überschrieben werden.",
    settings_min_time: "Standard min. Zeit zwischen Änderungen (s)",
    settings_min_time_hint: "Mindestabstand in Sekunden zwischen Positionsänderungen (Motorschutz). Kann pro Behang überschrieben werden.",
    settings_command_stagger: "Kommando-Verzögerung (s)",
    settings_command_stagger_hint: "Verzögerung in Sekunden zwischen Kommandos, wenn mehrere Behänge gleichzeitig fahren. Empfohlen 0,3-0,5 für Funksysteme (Z-Wave, Zigbee). 0 = keine Verzögerung.",
    settings_logbook_enabled: "Logbuch-Einträge schreiben",
    settings_logbook_enabled_hint: "Bewegungen, Sperren, Pausen und Windschutz im Home-Assistant-Logbuch protokollieren.",
    settings_update_check_enabled: "Auf Updates prüfen",
    settings_update_check_enabled_hint: "Beim Öffnen des Panels einmalig die öffentliche GitHub-API nach dem neuesten Release abfragen und einen Update-Hinweis anzeigen. Deaktivieren, um jegliche Anfrage an GitHub zu unterbinden.",
    settings_current_value: "Aktuell",
    settings_validation_min_max: "Min muss kleiner als Max sein",
    settings_workday_sensor: "Arbeitstag-Sensor",
    settings_workday_hint: "Binärsensor zur Arbeitstag-Erkennung (z. B. HA Workday-Integration). Wird vom Bedingungstyp 'Arbeitstag-Sensor' in Regeln verwendet.",
    settings_section_wind: "Windschutz",
    settings_wind_hint: "Sicherheitsfeature: Fährt alle Behänge hoch, wenn die Windgeschwindigkeit den Schwellwert überschreitet. Deaktiviert sich, wenn die Geschwindigkeit unter Schwellwert minus Hysterese fällt.",
    settings_wind_sensor: "Windgeschwindigkeits-Sensor",
    settings_wind_threshold: "Schwellwert (Aktivierung)",
    settings_wind_hysteresis: "Hysterese (Deaktivierungsdifferenz)",
    settings_section_solar: "Pr\u00E4ventive Beschattung",
    settings_solar_hint: "Sensor f\u00FCr Sonneneinstrahlung (z.\u00A0B. PV-Leistung in W, Solarstrahlung in W/m\u00B2 oder Helligkeit in Lux). Bei \u00DCberschreitung des Schwellwerts wird bereits innerhalb der Komfortzone beschattet.",
    settings_solar_sensor: "Solarintensit\u00E4ts-Sensor",
    settings_solar_threshold: "Solarintensit\u00E4ts-Schwellwert",
    settings_solar_threshold_hint: "Beschattung beginnt innerhalb der Komfortzone, wenn dieser Wert \u00FCberschritten wird.",
    settings_solar_hysteresis: "Schwellwert-Puffer",
    settings_solar_hysteresis_hint: "Totband in der Einheit des Sensors. Die Beschattung startet erst oberhalb von Schwelle + Puffer und endet erst unterhalb von Schwelle - Puffer. So schaltet ein um die Schwelle schwankender Sensor die Beschattung nicht bei jedem Messwert um. 0 schaltet den Puffer ab.",
    settings_solar_short: "Solar:",
    status_auto: "Auto",
    status_paused: "Pausiert",
    pause_next_event: "bis zum nächsten Ereignis",
    cover_sort: "Sortieren nach",
    cover_sort_reverse: "Reihenfolge umkehren",
    cover_current_rule: "Jetzt",
    cover_next_rule: "Danach",
    cover_waiting_rule: "Oder",
    cover_waiting_when: "wenn",
    forecast_tomorrow: "morgen",
    forecast_hint: "Erwarteter Zeitpunkt nach Uhrzeit, Sonne und Arbeitstagkalender, falls die übrigen Bedingungen so bleiben.",
    forecast_calendar_missing: "Feiertage nicht berücksichtigt: kein Workday-Kalender für eine Arbeitstag-Bedingung.",
    cover_slider_hint: "Eine Bewegung hier zählt als manuelle Bedienung und pausiert die Automatik.",
    status_manual: "Manuell",
    status_locked: "Gesperrt",
    status_venting: "Lüften",
    status_wind_protected: "Windschutz",
    weather_sunny: "Sonnig",
    weather_cloudy: "Bewölkt",
    weather_partlycloudy: "Teils bewölkt",
    weather_rainy: "Regen",
    weather_pouring: "Starkregen",
    weather_snowy: "Schnee",
    weather_snowy_rainy: "Schneeregen",
    weather_windy: "Windig",
    weather_windy_variant: "Windig & bewölkt",
    weather_fog: "Nebel",
    weather_hail: "Hagel",
    weather_lightning: "Gewitter",
    weather_lightning_rainy: "Gewitter mit Regen",
    weather_exceptional: "Extremwetter",
    weather_clear_night: "Klare Nacht",
    weather_unknown: "Unbekannt",
    info_sun_title: "Sonnenposition (Azimut / Elevation)",
    info_outdoor_title: "Außentemperatur",
    info_solar_title: "Solarintensität",
    info_solar_exceeded_title: "Solar über Schwellwert – präventive Beschattung aktiv",
    rule_active_for: "Aktiv für",
    rule_covers_count: "Behang/Behänge",
    rule_inactive: "Nicht aktiv",
    master_enabled: "Automatik",
    master_enabled_hint: "Sperr- und Lüftungsschutz bleiben auch bei deaktivierter Automatik aktiv.",
    log_time: "Zeit",
    log_event: "Ereignis",
    log_cover: "Behang",
    log_message: "Details",
    log_type_position: "Position",
    log_type_status: "Status",
    log_type_rule: "Regel",
    log_type_wind: "Wind",
    log_loading: "Protokoll wird geladen...",
    log_empty: "Keine Einträge in den letzten 3 Tagen.",
    log_filter_all: "Alle",
    log_clear: "Protokoll leeren",
    log_clear_confirm: "Alle Protokolleinträge löschen?",
    settings_section_backup: "Backup",
    settings_backup_hint: "Exportiere die gesamte Konfiguration als JSON-Datei. Der Import ersetzt alle Einstellungen, Behänge, Fassaden, Regeln und Szenarien.",
    settings_export: "Konfiguration exportieren",
    settings_import: "Konfiguration importieren",
    settings_import_confirm: "Die gesamte Konfiguration wird ersetzt. Fortfahren?",
    settings_import_success: "Konfiguration erfolgreich importiert.",
    settings_import_error: "Import fehlgeschlagen",
    settings_export_error: "Export fehlgeschlagen",
    settings_language: "Sprache",
    settings_language_hint: "Sprache dieses Panels. Automatisch folgt der Sprache von Home Assistant.",
    settings_language_auto: "Automatisch (wie Home Assistant)",
  },
  fr: {
    title: "Shutter Matic",
    version_link_title: "Ouvrir les notes de version sur GitHub",
    update_badge_title: "Mise à jour disponible – ouvrir les notes de version sur GitHub",
    tabs: { covers: "Volets", facades: "Façades", rules: "Règles", scenarios: "Scénarios", settings: "Paramètres", log: "Journal" },
    nav_label: "Sections",
    loading: "Chargement de la configuration...",
    error_load: "Échec du chargement de la configuration.",
    retry: "Réessayer",
    saved: "Enregistré",
    save: "Enregistrer",
    cancel: "Annuler",
    delete: "Supprimer",
    confirm_delete: "Vraiment supprimer ?",
    add: "Ajouter",
    edit: "Modifier",
    close: "Fermer",
    none: "Aucun",
    enabled: "Activé",
    active: "Actif",
    activate: "Activer",
    name: "Nom",
    // Covers
    cover_facade: "Façade",
    cover_facade_hint: "Détermine quelles règles de façade s'appliquent à ce volet.",
    cover_status: "Statut",
    cover_pause_duration: "Durée de pause (min)",
    cover_pause_duration_hint: "Durée de mise en pause de l'automatisation après une commande manuelle. 0 = pause jusqu'au prochain événement (changement de règle). Vide = valeur globale par défaut.",
    cover_indoor_temp: "Capteur de température intérieure",
    cover_indoor_temp_hint: "Capteur propre à ce volet pour le mode confort. Remplace le capteur global.",
    cover_lock_sensor: "Capteur de verrouillage",
    cover_lock_sensor_hint: "Capteur d'ouverture de fenêtre. Fenêtre ouverte : le volet se place en position de verrouillage (sécurité).",
    cover_lock_position: "Position de verrouillage",
    cover_lock_position_hint: "Position cible lorsque la fenêtre est ouverte. Vide = valeur globale par défaut.",
    cover_vent_sensor: "Capteur d'aération",
    cover_vent_sensor_hint: "Capteur de fenêtre en oscillo-battant. Fenêtre basculée : le volet se place en position d'aération.",
    cover_vent_position: "Position d'aération",
    cover_vent_position_hint: "Position cible lorsque la fenêtre est basculée. Vide = valeur globale par défaut.",
    cover_comfort_min: "Temp. confort min",
    cover_comfort_max: "Temp. confort max",
    cover_comfort_hint: "Plage de confort propre à la pièce. Vide = valeurs globales des paramètres.",
    cover_preemptive_shading: "Ombrage préventif activé",
    cover_preemptive_shading_hint: "Si activé, le capteur solaire global peut déclencher l'ombrage dans la zone de confort. À désactiver pour les pièces qui doivent se réchauffer rapidement (ex. salle de bain).",
    cover_inverted: "Inversé",
    cover_inverted_hint: "À activer si 100 % signifie fermé (sens moteur inversé).",
    cover_lock_tilt: "Inclinaison de verrouillage",
    cover_vent_tilt: "Inclinaison d'aération",
    cover_inverted_tilt: "Inclinaison inversée",
    cover_min_pos_change: "Variation de position min.",
    cover_min_pos_change_hint: "Écart de position minimal pour déclencher un mouvement. Vide = valeur globale par défaut.",
    cover_min_time: "Délai min. entre changements (s)",
    cover_min_time_hint: "Nombre minimal de secondes entre deux changements de position. Vide = valeur globale par défaut.",
    cover_section_base: "Général",
    cover_section_sensors: "Capteurs",
    cover_section_advanced: "Avancé",
    cover_section_tilt: "Inclinaison",
    cover_auto_enabled: "Automatisation activée",
    cover_temp: "Temp.",
    cover_current_pos: "Actuelle",
    cover_target_pos: "Cible",
    cover_position: "Position",
    cover_position_target_label: "Cible",
    cover_hysteresis_position: "Changement de position trop faible",
    cover_hysteresis_time: "Trop tôt depuis le dernier changement",
    cover_rule: "Règle",
    cover_no_rule: "–",
    cover_resume: "Reprendre",
    cover_goto_rule: "Ouvrir la règle",
    cover_remove: "Retirer le volet",
    rule_next_event: "Prochain événement",
    rule_next_active: "Active maintenant",
    rule_next_if: "si",
    rule_next_or: "ou",
    rule_next_scenario_off: "Désactivée dans le scénario actuel",
    cover_auto_switch: "Automatisation de ce volet",
    cover_auto_off: "Automatisation désactivée : aucune règle ne déplace ce volet. Les protections verrouillage, aération et vent restent actives.",
    cover_sort_manual: "Manuel",
    cover_drag: "Glisser pour déplacer",
    cover_unsaved: "Modifications non enregistrées : {n}",
    cover_no_changes: "Aucune modification",
    cover_saving: "Enregistrement…",
    cover_save_failed: "Non enregistré :",
    cover_discard: "Abandonner",
    cover_save_confirm: "Enregistrer ces modifications pour {name} ?",
    cover_save_ok: "Oui, enregistrer",
    rule_save_confirm: "Enregistrer les modifications de la règle « {name} » ?",
    scenario_save_confirm: "Enregistrer les modifications du scénario « {name} » ?",
    facade_save_confirm: "Enregistrer les modifications de la façade « {name} » ?",
    settings_save_confirm: "Enregistrer ces réglages ?",
    scenario_unsaved: "Modifications non enregistrées",
    info_workday: "Jour ouvré",
    info_weekend: "Week-end",
    info_holiday: "Jour férié",
    info_next_holiday: "prochain férié {date}",
    info_workday_title: "Aujourd’hui selon le capteur de jour ouvré, et le prochain jour férié du lundi au vendredi",
    cover_keep: "Garder ce volet",
    cover_remove_pending: "Ce volet sera retiré lorsque vous appuierez sur Enregistrer.",
    cover_remove_confirm: "Retirer {name} de Shutter Matic ? Ses réglages seront perdus.",
    cover_remove_ok: "Oui, retirer",
    value_on: "activé",
    value_off: "désactivé",
    value_default: "par défaut",
    cover_last_change: "Dernier changement",
    cover_just_now: "à l'instant",
    time_ago_min: "il y a {n} min",
    time_ago_h: "il y a {n} h",
    time_ago_h_m: "il y a {h} h {m} min",
    show_hint: "Afficher l'aide",
    comfort_cooling: "Refroidissement",
    comfort_heating: "Chauffage",
    comfort_neutral: "Neutre",
    cover_add: "Ajouter des volets",
    // Facades
    facade_direction: "Côté",
    facade_direction_hint: "Gauche et droite s'entendent vus de l'extérieur, face à la zone de vie.",
    facade_azimuth_start: "Azimut début",
    facade_azimuth_end: "Azimut fin",
    facade_azimuth_hint: "Relèvements réels (boussole) où le soleil arrive sur cette façade et la quitte.",
    facade_min_elevation: "Élévation min.",
    facade_min_elevation_hint: "Élévation solaire minimale pour que cette façade soit considérée comme ensoleillée.",
    facade_covers: "Volets associés",
    facade_add: "Ajouter une façade",
    facade_no_covers: "Aucun volet associé",
    facade_sun_active: "Soleil sur la façade",
    facade_dir_north: "Arrière",
    facade_dir_east: "Côté droit",
    facade_dir_south: "Zone de vie",
    facade_dir_west: "Côté gauche",
    facade_facing: "Orientée vers",
    facade_width: "Largeur",
    facade_width_hint: "Largeur de la façade, en degrés. Le soleil compte comme sur la façade tant qu'il s'écarte au plus de la moitié de cette valeur de la direction vers laquelle elle est orientée. Plus large = le soleil compte plus tôt et plus longtemps.",
    facade_advanced: "Plage d'azimut exacte",
    facade_range_text: "De {start}° à {end}° ({width}° de large).",
    facade_sun_today: "Aujourd'hui le soleil est sur cette façade de {entry} à {exit}.",
    facade_sun_never: "Aujourd'hui le soleil n'atteint pas cette façade.",
    house_sides_title: "Côtés de la maison",
    house_sides_hint: "Chaque côté tourne avec la maison. Une façade rattachée à un côté de la maison en suit la plage. Le nom et la largeur se changent ici ; un côté sans nom garde son nom par défaut. Gauche et droite s'entendent vus de l'extérieur, face à la zone de vie.",
    facade_mode_side: "Côté de la maison",
    facade_mode_custom: "Orientation personnalisée",
    facade_mode_side_note: "Suit la maison : quand vous tournez la maison ou changez la largeur du côté dans Paramètres > Maison, cette façade suit.",
    facade_mode_custom_note: "A sa propre direction et sa propre largeur, qui ne changent pas quand la maison tourne.",
    // Rules
    rule_priority: "Priorité",
    rule_target_pos: "Position cible",
    rule_target_pos_hint: "Position du volet lorsque cette règle s'applique (0 = fermé, 100 = entièrement ouvert).",
    rule_target_tilt: "Inclinaison cible",
    rule_cover_positions: "Positions par volet",
    rule_cover_positions_hint: "Laisser vide pour utiliser la position cible de la règle.",
    rule_cover_positions_count: "avec position propre",
    rule_cover_pos_label: "Position",
    rule_cover_tilt_label: "Inclinaison",
    rule_operator: "Opérateur des conditions",
    rule_operator_hint: "ET = toutes les conditions doivent être remplies. OU = une seule condition suffit.",
    rule_operator_and: "ET (toutes requises)",
    rule_operator_or: "OU (une seule suffit)",
    rule_operator_and_short: "ET",
    rule_operator_or_short: "OU",
    rule_conditions: "Conditions",
    rule_facades: "Façades",
    rule_covers: "Volets",
    rule_assignment_hint: "Limite cette règle à certaines façades/volets. Vide = s'applique à tous les volets.",
    rule_add: "Ajouter une règle",
    rule_new: "Nouvelle règle",
    rule_run: "Exécuter maintenant",
    rule_shortcut: "Raccourci dans Volets",
    rule_shortcut_none: "Aucun",
    rule_shortcut_with: "Avec conditions",
    rule_shortcut_without: "Sans conditions",
    rule_run_title_with: "Action manuelle avec contrôle des règles : {name}",
    rule_run_title_without: "Action manuelle sans contrôle des règles : {name}",
    rule_run_mode_with: "avec contrôle des règles",
    rule_run_mode_without: "sans contrôle des règles",
    rule_run_hint_with: "Déplace les volets dont les conditions sont remplies maintenant.",
    rule_run_hint_without: "Déplace les volets quelles que soient les conditions.",
    rule_run_col_cover: "Volet",
    rule_run_col_result: "Résultat",
    cover_run_rules: "Exécuter une règle :",
    settings_slider_drag_only: "Déplacer les curseurs par leur bouton uniquement",
    settings_slider_drag_only_hint: "Un appui ou un clic ailleurs sur un curseur de position est sans effet : aucun volet ne bouge par erreur.",
    rule_run_pause_timed: "Les volets que l’automatisme placerait ailleurs sont mis en pause pendant {minutes} min.",
    rule_run_pause_event: "Les volets que l’automatisme placerait ailleurs sont mis en pause jusqu’au prochain événement.",
    rule_run_unsaved: "Les modifications non enregistrées sont ignorées.",
    rule_run_skipped: "Non déplacés :",
    rule_run_failed: "La règle n’a pas pu être exécutée : ",
    rule_run_pause_own: "Les volets que l’automatisme placerait ailleurs sont mis en pause comme après une commande manuelle (certains avec leur propre durée).",
    rule_run_no_covers: "Cette règle n’a aucun volet à déplacer.",
    rule_run_reason_wind: "protection vent",
    rule_run_reason_locked: "fenêtre ouverte",
    rule_run_reason_automation_off: "automatisme désactivé",
    rule_run_reason_unavailable: "indisponible",
    rule_run_reason_conditions: "conditions non remplies",
    rule_warn_matches_none: "Aucune condition, ni façade ni volet choisi : l’automatisme n’applique jamais cette règle.",
    rule_name_required: "Veuillez donner un nom à la règle.",
    rule_save_applies: "La règle s’applique immédiatement et peut déplacer des volets.",
    rule_warn_no_conditions: "Aucune condition : la règle s’applique en permanence.",
    rule_warn_all_covers: "Aucune façade ni volet choisi : la règle s’applique à tous les volets.",
    rule_duplicate: "Dupliquer",
    rule_copy_suffix: "(copie)",
    rule_add_condition: "Ajouter une condition",
    rule_no_conditions: "Aucune condition",
    rule_reorder_hint: "Glisser pour réordonner. La règle la plus haute l'emporte si plusieurs règles s'appliquent.",
    rule_drag_handle: "Glisser pour réordonner",
    // Condition types
    cond_sun_on_facade: "Soleil sur la façade",
    cond_sun_elevation_above: "Élévation solaire supérieure à",
    cond_sun_elevation_below: "Élévation solaire inférieure à",
    cond_temperature_above: "Température extérieure supérieure à",
    cond_temperature_below: "Température extérieure inférieure à",
    cond_temperature_comfort: "Confort thermique",
    cond_time_between: "Heure comprise entre",
    cond_time_after_sunrise: "Après le lever du soleil",
    cond_time_after_sunset: "Après le coucher du soleil",
    cond_time_before_sunrise: "Avant le lever du soleil",
    cond_time_before_sunset: "Avant le coucher du soleil",
    cond_state_is: "L'état est",
    cond_numeric_state: "Valeur numérique",
    cond_weather_is: "La météo est",
    cond_day_of_week: "Jour de la semaine",
    cond_workday: "Capteur jour ouvré",
    // Condition params
    param_elevation: "Élévation",
    param_temperature: "Température",
    param_start_time: "Heure de début",
    param_end_time: "Heure de fin",
    param_offset: "Décalage (min)",
    param_entity_id: "ID d'entité",
    param_entity_search: "Rechercher un nom ou un ID d'entité…",
    param_state: "État",
    param_operator: "Comparaison",
    param_value: "Valeur",
    param_hysteresis: "Marge",
    opt_above: "supérieur à",
    opt_below: "inférieur à",
    param_weather: "Condition météo",
    param_mode: "Mode",
    param_days: "Jours",
    param_select_type: "Choisir le type de condition",
    cond_preview_active: "remplie",
    cond_preview_inactive: "non remplie",
    cond_preview_context: "dépend du contexte",
    day_mon: "Lun", day_tue: "Mar", day_wed: "Mer", day_thu: "Jeu", day_fri: "Ven", day_sat: "Sam", day_sun: "Dim",
    opt_on: "Activé (jour ouvré)", opt_off: "Désactivé (jour non ouvré)",
    opt_cooling: "Refroidissement", opt_heating: "Chauffage",
    // Scenarios
    scenario_add: "Ajouter un scénario",
    scenario_icon: "Icône",
    scenario_icon_custom: "Icône MDI personnalisée",
    scenario_icon_custom_hint: "Saisissez un nom d'icône Material Design (ex. mdi:lightbulb). Liste complète sur materialdesignicons.com.",
    scenario_no_rules: "Aucune règle configurée",
    // Settings
    settings_outdoor_temp: "Capteur de température extérieure",
    settings_outdoor_temp_short: "Ext. :",
    settings_outdoor_temp_hint: "Utilisé pour les conditions de règle basées sur la température (supérieure/inférieure à).",
    settings_indoor_temp: "Capteur de température intérieure (global)",
    settings_indoor_temp_hint: "Valeur de repli pour les volets sans capteur intérieur propre. Sert au mode confort et aux décisions d'ombrage.",
    settings_weather: "Entité météo",
    settings_weather_hint: "Utilisée pour les conditions de règle basées sur la météo (ex. n'ombrer que par temps ensoleillé).",
    settings_comfort_min: "Temp. confort min",
    settings_comfort_max: "Temp. confort max",
    settings_comfort_hint: "Définit la plage de confort. Sous le min = mode chauffage (pas d'ombrage, profiter de la chaleur solaire). Au-dessus du max = mode refroidissement (ombrage actif). Entre les deux = neutre (position actuelle conservée).",
    settings_comfort_hysteresis: "Hystérésis",
    settings_comfort_hysteresis_hint: "Marge de température aux limites de confort pour éviter l'oscillation entre les modes (ex. 1,0 = le mode ne change qu'un degré au-delà du seuil).",
    settings_threshold_hysteresis: "Marge de seuil",
    settings_threshold_hysteresis_hint: "Zone morte pour les conditions de règle « température supérieure/inférieure à ». Une condition ne devient vraie qu'au-dessus de seuil + marge et fausse qu'en dessous de seuil - marge : un capteur extérieur qui stagne au seuil ne fait plus basculer la règle à chaque mesure. 0 désactive la marge.",
    settings_house_rotation: "Orientation de la zone de vie (degrés)",
    settings_house_rotation_hint: "Direction de la boussole vers laquelle la zone de vie est orientée, le côté de la maison dessiné avec le trait épais (0 = nord, 90 = est, 180 = sud, 270 = ouest). Les façades rattachées à un côté de la maison la suivent. Faites glisser la maison sur la boussole, maintenez Maj pour aligner par pas de 45°.",
    settings_house_rotation_reset: "Réinitialiser",
    settings_section_general: "Général",
    settings_accent_color: "Couleur d’accent",
    settings_accent_color_hint: "Couleur des curseurs, interrupteurs, boutons, onglets et liens de ce panneau. Les couleurs d’état ne changent pas.",
    settings_accent_theme: "Couleur du thème",
    settings_background: "Arrière-plan",
    settings_background_hint: "Fond gris de ce panneau, avec texte clair. Thème suit Home Assistant.",
    settings_background_theme: "Thème",
    settings_background_grey: "Gris",
    settings_slider_step: "Résolution des curseurs (%)",
    settings_slider_step_hint: "Pas des curseurs de position dans l’onglet Volets, de 1 à 25. 0 % et 100 % restent toujours possibles.",
    settings_section_house: "Maison",
    settings_section_facades: "Façades",
    param_duration: "Durée (min)",
    param_unlimited: "sans limite",
    cond_window: "Prochaine plage : {start} – {end}",
    cond_window_from: "Prochain début : {start}",
    settings_section_sensors: "Capteurs",
    settings_section_comfort: "Confort",
    settings_section_automation: "Automatisation",
    settings_pause_duration: "Durée de pause par défaut (min)",
    settings_pause_duration_hint: "Durée de mise en pause de l'automatisation après une commande manuelle d'un volet. 0 = pause jusqu'au prochain événement (changement de règle). Modifiable par volet.",
    settings_lock_position: "Position de verrouillage par défaut",
    settings_lock_position_hint: "Position cible lorsque la fenêtre est ouverte (100 = entièrement ouvert). Modifiable par volet.",
    settings_lock_tilt_position: "Inclinaison de verrouillage par défaut",
    settings_lock_tilt_position_hint: "Inclinaison lorsque la fenêtre est ouverte. Laisser vide pour ne pas piloter l'inclinaison.",
    settings_vent_position: "Position d'aération par défaut",
    settings_vent_position_hint: "Position cible lorsque la fenêtre est basculée (ex. 30 pour un espace d'aération). Modifiable par volet.",
    settings_vent_tilt_position: "Inclinaison d'aération par défaut",
    settings_vent_tilt_position_hint: "Inclinaison lorsque la fenêtre est basculée. Laisser vide pour ne pas piloter l'inclinaison.",
    settings_min_position_change: "Variation de position min. par défaut (%)",
    settings_min_position_change_hint: "Écart de position minimal en pourcentage pour déclencher un mouvement. Modifiable par volet.",
    settings_min_time: "Délai min. entre changements par défaut (s)",
    settings_min_time_hint: "Nombre minimal de secondes entre deux changements de position (protection moteur). Modifiable par volet.",
    settings_command_stagger: "Délai entre commandes (s)",
    settings_command_stagger_hint: "Délai en secondes entre les commandes lorsque plusieurs volets bougent en même temps. Recommandé : 0,3-0,5 pour les systèmes radio (Z-Wave, Zigbee). 0 = aucun délai.",
    settings_logbook_enabled: "Écrire dans le journal de bord",
    settings_logbook_enabled_hint: "Enregistre les mouvements des volets, verrouillages/déverrouillages, pauses/reprises et la protection contre le vent dans le journal de bord de Home Assistant.",
    settings_update_check_enabled: "Vérifier les mises à jour",
    settings_update_check_enabled_hint: "À l'ouverture du panneau, interroge une fois l'API publique GitHub pour connaître la dernière version et afficher un avis de mise à jour. Désactiver pour empêcher toute requête sortante vers GitHub.",
    settings_current_value: "Actuel",
    settings_validation_min_max: "Le min. doit être inférieur au max.",
    settings_workday_sensor: "Capteur jour ouvré",
    settings_workday_hint: "Capteur binaire de détection des jours ouvrés (ex. intégration Workday de HA). Utilisé par le type de condition « Capteur jour ouvré » dans les règles.",
    settings_section_wind: "Protection contre le vent",
    settings_wind_hint: "Fonction de sécurité : remonte tous les volets lorsque la vitesse du vent dépasse le seuil. Se désactive lorsque la vitesse repasse sous le seuil moins l'hystérésis.",
    settings_wind_sensor: "Capteur de vitesse du vent",
    settings_wind_threshold: "Seuil (activation)",
    settings_wind_hysteresis: "Hystérésis (écart de désactivation)",
    settings_section_solar: "Ombrage préventif",
    settings_solar_hint: "Capteur de rayonnement solaire (ex. puissance PV en W, irradiance en W/m² ou luminosité en lux). Lorsque le seuil est dépassé, l'ombrage démarre déjà dans la zone de confort.",
    settings_solar_sensor: "Capteur d'intensité solaire",
    settings_solar_threshold: "Seuil d'intensité solaire",
    settings_solar_threshold_hint: "L'ombrage démarre dans la zone de confort lorsque cette valeur est dépassée.",
    settings_solar_hysteresis: "Marge de seuil",
    settings_solar_hysteresis_hint: "Zone morte dans l'unité du capteur. L'ombrage démarre au-dessus de seuil + marge et ne s'arrête qu'en dessous de seuil - marge : un capteur qui fluctue autour du seuil ne bascule plus l'ombrage à chaque mesure. 0 désactive la marge.",
    settings_solar_short: "Solaire :",
    status_auto: "Auto",
    status_paused: "En pause",
    pause_next_event: "jusqu'au prochain événement",
    cover_sort: "Trier par",
    cover_sort_reverse: "Inverser l’ordre",
    cover_current_rule: "Actuelle",
    cover_next_rule: "Suivante",
    cover_waiting_rule: "Ou",
    cover_waiting_when: "quand",
    forecast_tomorrow: "demain",
    forecast_hint: "Heure prévue d'après l'horloge, le soleil et le calendrier des jours ouvrés, si les autres conditions restent inchangées.",
    forecast_calendar_missing: "Jours fériés non pris en compte : pas de calendrier Workday pour une condition de jour ouvré.",
    cover_slider_hint: "Déplacer un volet ici compte comme une commande manuelle et met l'automatisation en pause.",
    status_manual: "Manuel",
    status_locked: "Verrouillé",
    status_venting: "Aération",
    status_wind_protected: "Protection vent",
    weather_sunny: "Ensoleillé",
    weather_cloudy: "Nuageux",
    weather_partlycloudy: "Partiellement nuageux",
    weather_rainy: "Pluvieux",
    weather_pouring: "Forte pluie",
    weather_snowy: "Neigeux",
    weather_snowy_rainy: "Neige fondue",
    weather_windy: "Venteux",
    weather_windy_variant: "Venteux et nuageux",
    weather_fog: "Brouillard",
    weather_hail: "Grêle",
    weather_lightning: "Éclairs",
    weather_lightning_rainy: "Orage",
    weather_exceptional: "Temps exceptionnel",
    weather_clear_night: "Nuit claire",
    weather_unknown: "Inconnu",
    info_sun_title: "Position du soleil (azimut / élévation)",
    info_outdoor_title: "Température extérieure",
    info_solar_title: "Intensité solaire",
    info_solar_exceeded_title: "Solaire au-dessus du seuil – ombrage préventif actif",
    rule_active_for: "Active pour",
    rule_covers_count: "volet(s)",
    rule_inactive: "Ne s'applique pas",
    master_enabled: "Automatisation",
    master_enabled_hint: "Les protections de verrouillage et d'aération restent actives même lorsque l'automatisation est désactivée.",
    log_time: "Heure",
    log_event: "Événement",
    log_cover: "Volet",
    log_message: "Détails",
    log_type_position: "Position",
    log_type_status: "Statut",
    log_type_rule: "Règle",
    log_type_wind: "Vent",
    log_loading: "Chargement du journal...",
    log_empty: "Aucune entrée de journal sur les 3 derniers jours.",
    log_filter_all: "Tout",
    log_clear: "Vider le journal",
    log_clear_confirm: "Supprimer toutes les entrées du journal ?",
    settings_section_backup: "Sauvegarde",
    settings_backup_hint: "Exporte l'ensemble de la configuration dans un fichier JSON. L'import remplace tous les paramètres, volets, façades, règles et scénarios.",
    settings_export: "Exporter la configuration",
    settings_import: "Importer la configuration",
    settings_import_confirm: "La configuration entière va être remplacée. Continuer ?",
    settings_import_success: "Configuration importée avec succès.",
    settings_import_error: "Échec de l'import",
    settings_export_error: "Échec de l'export",
    settings_language: "Langue",
    settings_language_hint: "Langue de ce panneau. Automatique suit la langue de Home Assistant.",
    settings_language_auto: "Automatique (comme Home Assistant)",
  },
  it: {
    title: "Shutter Matic",
    version_link_title: "Apri le note di rilascio su GitHub",
    update_badge_title: "Aggiornamento disponibile - apri le note di rilascio su GitHub",
    tabs: { covers: "Tapparelle", facades: "Facciate", rules: "Regole", scenarios: "Scenari", settings: "Impostazioni", log: "Registro" },
    nav_label: "Sezioni",
    loading: "Caricamento della configurazione...",
    error_load: "Impossibile caricare la configurazione.",
    retry: "Riprova",
    saved: "Salvato",
    save: "Salva",
    cancel: "Annulla",
    delete: "Elimina",
    confirm_delete: "Eliminare davvero?",
    add: "Aggiungi",
    edit: "Modifica",
    close: "Chiudi",
    none: "Nessuno",
    enabled: "Attiva",
    active: "Attivo",
    activate: "Attiva",
    name: "Nome",
    cover_facade: "Facciata",
    cover_facade_hint: "Determina quali regole di facciata valgono per questa tapparella.",
    cover_status: "Stato",
    cover_pause_duration: "Durata della pausa (min)",
    cover_pause_duration_hint: "Per quanto tempo l'automazione resta in pausa dopo un comando manuale. 0 = pausa fino al prossimo evento (cambio di regola). Vuoto = valore globale.",
    cover_indoor_temp: "Sensore di temperatura interna",
    cover_indoor_temp_hint: "Sensore per singola tapparella per la modalità comfort. Sostituisce il sensore globale.",
    cover_lock_sensor: "Sensore di blocco",
    cover_lock_sensor_hint: "Contatto della finestra. Quando è aperta, la tapparella va alla posizione di blocco (sicurezza).",
    cover_lock_position: "Posizione di blocco",
    cover_lock_position_hint: "Posizione da raggiungere quando la finestra è aperta. Vuoto = valore globale.",
    cover_vent_sensor: "Sensore di ventilazione",
    cover_vent_sensor_hint: "Contatto per l'anta a ribalta. Quando è inclinata, la tapparella va alla posizione di ventilazione.",
    cover_vent_position: "Posizione di ventilazione",
    cover_vent_position_hint: "Posizione da raggiungere quando la finestra è a ribalta. Vuoto = valore globale.",
    cover_comfort_min: "Temp. comfort min",
    cover_comfort_max: "Temp. comfort max",
    cover_comfort_hint: "Intervallo di comfort per stanza. Vuoto = valori globali delle impostazioni.",
    cover_preemptive_shading: "Ombreggiatura preventiva attiva",
    cover_preemptive_shading_hint: "Se attiva, il sensore solare globale può far scendere la tapparella anche dentro la zona di comfort. Disattivala nelle stanze dove si vuole scaldare in fretta (es. bagno).",
    cover_inverted: "Invertita",
    cover_inverted_hint: "Attiva se 100% significa chiusa (motore con direzione invertita).",
    cover_lock_tilt: "Inclinazione di blocco",
    cover_vent_tilt: "Inclinazione di ventilazione",
    cover_inverted_tilt: "Inclinazione invertita",
    cover_min_pos_change: "Variazione minima di posizione",
    cover_min_pos_change_hint: "Differenza minima di posizione per avviare un movimento. Vuoto = valore globale.",
    cover_min_time: "Tempo minimo tra due cambi (s)",
    cover_min_time_hint: "Secondi minimi tra due cambi di posizione. Vuoto = valore globale.",
    cover_section_base: "Generale",
    cover_section_sensors: "Sensori",
    cover_section_advanced: "Avanzate",
    cover_section_tilt: "Inclinazione",
    cover_auto_enabled: "Automazione attiva",
    cover_temp: "Temp.",
    cover_current_pos: "Attuale",
    cover_target_pos: "Obiettivo",
    cover_position: "Posizione",
    cover_position_target_label: "Obiettivo",
    cover_hysteresis_position: "Variazione di posizione troppo piccola",
    cover_hysteresis_time: "Troppo presto dall'ultimo cambio",
    cover_rule: "Regola",
    cover_no_rule: "–",
    cover_resume: "Riprendi",
    cover_goto_rule: "Apri la regola",
    cover_remove: "Rimuovi tapparella",
    rule_next_event: "Prossimo evento",
    rule_next_active: "Attiva ora",
    rule_next_if: "se",
    rule_next_or: "oppure",
    rule_next_scenario_off: "Disattivata nello scenario attuale",
    cover_auto_switch: "Automazione di questa tapparella",
    cover_auto_off: "Automazione spenta: nessuna regola muove questa tapparella. Blocco, ventilazione e protezione dal vento restano attivi.",
    cover_sort_manual: "Manuale",
    cover_drag: "Trascina per spostare",
    cover_unsaved: "Modifiche non salvate: {n}",
    cover_no_changes: "Nessuna modifica",
    cover_saving: "Salvataggio…",
    cover_save_failed: "Non salvato:",
    cover_discard: "Scarta",
    cover_save_confirm: "Salvare queste modifiche per {name}?",
    cover_save_ok: "Sì, salva",
    rule_save_confirm: "Salvare le modifiche alla regola \"{name}\"?",
    scenario_save_confirm: "Salvare le modifiche allo scenario \"{name}\"?",
    facade_save_confirm: "Salvare le modifiche alla facciata \"{name}\"?",
    settings_save_confirm: "Salvare queste impostazioni?",
    scenario_unsaved: "Modifiche non salvate",
    info_workday: "Giorno feriale",
    info_weekend: "Fine settimana",
    info_holiday: "Festivo",
    info_next_holiday: "prossima festa {date}",
    info_workday_title: "Oggi secondo il sensore dei giorni lavorativi, e la prossima festa da lunedì a venerdì",
    cover_keep: "Mantieni questa tapparella",
    cover_remove_pending: "Questa tapparella verrà rimossa quando premi Salva.",
    cover_remove_confirm: "Rimuovere {name} da Shutter Matic? Le sue impostazioni andranno perse.",
    cover_remove_ok: "Sì, rimuovi",
    value_on: "on",
    value_off: "off",
    value_default: "predefinito",
    cover_last_change: "Ultimo cambio",
    cover_just_now: "proprio ora",
    time_ago_min: "{n} min fa",
    time_ago_h: "{n} h fa",
    time_ago_h_m: "{h} h {m} min fa",
    show_hint: "Mostra suggerimento",
    comfort_cooling: "Raffrescamento",
    comfort_heating: "Riscaldamento",
    comfort_neutral: "Neutro",
    cover_add: "Aggiungi tapparelle",
    facade_direction: "Lato",
    facade_direction_hint: "Destra e sinistra si intendono guardando la casa da fuori, dalla parte della zona giorno.",
    facade_azimuth_start: "Azimut iniziale",
    facade_azimuth_end: "Azimut finale",
    facade_azimuth_hint: "Direzioni reali della bussola in cui il sole entra ed esce da questa facciata.",
    facade_min_elevation: "Elevazione min.",
    facade_min_elevation_hint: "Elevazione minima del sole perché questa facciata conti come esposta al sole.",
    facade_covers: "Tapparelle assegnate",
    facade_add: "Aggiungi facciata",
    facade_no_covers: "Nessuna tapparella assegnata",
    facade_sun_active: "Sole sulla facciata",
    facade_dir_north: "Retro",
    facade_dir_east: "Lato destro",
    facade_dir_south: "Zona giorno",
    facade_dir_west: "Lato sinistro",
    facade_facing: "Rivolta verso",
    facade_width: "Ampiezza",
    facade_width_hint: "Quanto è larga la facciata, in gradi. Il sole conta come sulla facciata finché è lontano al massimo metà di questo valore dalla direzione verso cui è rivolta. Più larga = il sole conta prima e più a lungo.",
    facade_advanced: "Intervallo di azimut esatto",
    facade_range_text: "Da {start}° a {end}° ({width}° di ampiezza).",
    facade_sun_today: "Oggi il sole è sulla facciata dalle {entry} alle {exit}.",
    facade_sun_never: "Oggi il sole non raggiunge questa facciata.",
    house_sides_title: "Lati della casa",
    house_sides_hint: "Ogni lato ruota con la casa. Una facciata impostata su un lato della casa ne segue l'intervallo. Nome e ampiezza si cambiano qui; un lato senza nome usa il nome predefinito. Destra e sinistra si intendono guardando la casa da fuori, dalla parte della zona giorno.",
    facade_mode_side: "Lato della casa",
    facade_mode_custom: "Orientamento personalizzato",
    facade_mode_side_note: "Segue la casa: quando ruoti la casa o cambi l'ampiezza del lato in Impostazioni > Casa, questa facciata lo segue.",
    facade_mode_custom_note: "Ha una direzione e un'ampiezza sue, che non cambiano quando ruoti la casa.",
    rule_priority: "Priorità",
    rule_target_pos: "Posizione obiettivo",
    rule_target_pos_hint: "Posizione della tapparella quando la regola si applica (0 = chiusa, 100 = completamente aperta).",
    rule_target_tilt: "Inclinazione obiettivo",
    rule_cover_positions: "Posizioni per tapparella",
    rule_cover_positions_hint: "Lascia vuoto per usare la posizione obiettivo della regola.",
    rule_cover_positions_count: "con posizione propria",
    rule_cover_pos_label: "Posizione",
    rule_cover_tilt_label: "Inclinazione",
    rule_operator: "Operatore delle condizioni",
    rule_operator_hint: "E = tutte le condizioni devono valere. O = ne basta una.",
    rule_operator_and: "E (tutte devono valere)",
    rule_operator_or: "O (ne basta una)",
    rule_operator_and_short: "E",
    rule_operator_or_short: "O",
    rule_conditions: "Condizioni",
    rule_facades: "Facciate",
    rule_covers: "Tapparelle",
    rule_assignment_hint: "Limita questa regola a certe facciate o tapparelle. Vuoto = vale per tutte le tapparelle.",
    rule_add: "Aggiungi regola",
    rule_new: "Nuova regola",
    rule_run: "Esegui ora",
    rule_shortcut: "Scorciatoia in Tapparelle",
    rule_shortcut_none: "Nessuna",
    rule_shortcut_with: "Con condizioni",
    rule_shortcut_without: "Senza condizioni",
    rule_run_title_with: "Azione manuale con controllo della regola: {name}",
    rule_run_title_without: "Azione manuale senza controllo della regola: {name}",
    rule_run_mode_with: "con controllo della regola",
    rule_run_mode_without: "senza controllo della regola",
    rule_run_hint_with: "Muove le tapparelle le cui condizioni sono soddisfatte adesso.",
    rule_run_hint_without: "Muove le tapparelle qualunque cosa dicano le condizioni.",
    rule_run_col_cover: "Tapparella",
    rule_run_col_result: "Risultato",
    cover_run_rules: "Esegui regola:",
    settings_slider_drag_only: "Muovi i cursori solo dal pomello",
    settings_slider_drag_only_hint: "Un tocco o un clic in un altro punto del cursore di posizione non fa nulla, così una tapparella non si muove per errore.",
    rule_run_pause_timed: "Le tapparelle che l'automazione porterebbe altrove restano in pausa per {minutes} min.",
    rule_run_pause_event: "Le tapparelle che l'automazione porterebbe altrove restano in pausa fino al prossimo evento.",
    rule_run_unsaved: "Le modifiche non salvate non sono incluse.",
    rule_run_skipped: "Non mosse:",
    rule_run_failed: "Impossibile eseguire la regola: ",
    rule_run_pause_own: "Le tapparelle che l'automazione porterebbe altrove restano in pausa come dopo un comando manuale (alcune hanno una durata di pausa propria).",
    rule_run_no_covers: "Questa regola non ha tapparelle da muovere.",
    rule_run_reason_wind: "protezione dal vento",
    rule_run_reason_locked: "finestra aperta",
    rule_run_reason_automation_off: "automazione spenta",
    rule_run_reason_unavailable: "non disponibile",
    rule_run_reason_conditions: "condizioni non soddisfatte",
    rule_warn_matches_none: "Nessuna condizione e nessuna facciata o tapparella selezionata: l'automazione non applica mai questa regola.",
    rule_name_required: "Inserisci un nome per la regola.",
    rule_save_applies: "La regola ha effetto subito e può muovere le tapparelle.",
    rule_warn_no_conditions: "Nessuna condizione: la regola vale sempre.",
    rule_warn_all_covers: "Nessuna facciata o tapparella selezionata: la regola vale per tutte le tapparelle.",
    rule_duplicate: "Duplica",
    rule_copy_suffix: "(copia)",
    rule_add_condition: "Aggiungi condizione",
    rule_no_conditions: "Nessuna condizione",
    rule_reorder_hint: "Trascina per riordinare. Con più regole valide vince quella in alto.",
    rule_drag_handle: "Trascina per riordinare",
    cond_sun_on_facade: "Sole sulla facciata",
    cond_sun_elevation_above: "Elevazione del sole sopra",
    cond_sun_elevation_below: "Elevazione del sole sotto",
    cond_temperature_above: "Temperatura esterna sopra",
    cond_temperature_below: "Temperatura esterna sotto",
    cond_temperature_comfort: "Comfort termico",
    cond_time_between: "Ora tra",
    cond_time_after_sunrise: "Ora dopo l'alba",
    cond_time_after_sunset: "Ora dopo il tramonto",
    cond_time_before_sunrise: "Ora prima dell'alba",
    cond_time_before_sunset: "Ora prima del tramonto",
    cond_state_is: "Lo stato è",
    cond_numeric_state: "Valore numerico",
    cond_weather_is: "Il meteo è",
    cond_day_of_week: "Giorno della settimana",
    cond_workday: "Sensore giorni lavorativi",
    param_elevation: "Elevazione",
    param_temperature: "Temperatura",
    param_start_time: "Ora di inizio",
    param_end_time: "Ora di fine",
    param_offset: "Scarto (min)",
    param_entity_id: "ID entità",
    param_entity_search: "Cerca nome o ID entità…",
    param_state: "Stato",
    param_operator: "Confronto",
    param_value: "Valore",
    param_hysteresis: "Margine",
    opt_above: "sopra",
    opt_below: "sotto",
    param_weather: "Condizione meteo",
    param_mode: "Modalità",
    param_days: "Giorni",
    param_select_type: "Scegli il tipo di condizione",
    cond_preview_active: "vale",
    cond_preview_inactive: "non vale",
    cond_preview_context: "dipende dal contesto",
    day_mon: "Lun",
    day_tue: "Mar",
    day_wed: "Mer",
    day_thu: "Gio",
    day_fri: "Ven",
    day_sat: "Sab",
    day_sun: "Dom",
    opt_on: "On (giorno lavorativo)",
    opt_off: "Off (giorno non lavorativo)",
    opt_cooling: "Raffrescamento",
    opt_heating: "Riscaldamento",
    scenario_add: "Aggiungi scenario",
    scenario_icon: "Icona",
    scenario_icon_custom: "Icona MDI personalizzata",
    scenario_icon_custom_hint: "Inserisci il nome di una qualsiasi icona Material Design (es. mdi:lightbulb). L'elenco completo è su materialdesignicons.com.",
    scenario_no_rules: "Nessuna regola configurata",
    settings_outdoor_temp: "Sensore di temperatura esterna",
    settings_outdoor_temp_short: "Esterna:",
    settings_outdoor_temp_hint: "Usato per le condizioni di temperatura delle regole (temperatura sopra/sotto).",
    settings_indoor_temp: "Sensore di temperatura interna (globale)",
    settings_indoor_temp_hint: "Alternativa per le tapparelle senza un proprio sensore interno. Usato per la modalità comfort e per le decisioni di ombreggiatura.",
    settings_weather: "Entità meteo",
    settings_weather_hint: "Usata per le condizioni meteo delle regole (es. ombreggia solo con il sole).",
    settings_comfort_min: "Temp. comfort min",
    settings_comfort_max: "Temp. comfort max",
    settings_comfort_hint: "Definisce l'intervallo di comfort. Sotto il minimo = riscaldamento (ombreggiatura spenta, si usa il calore del sole). Sopra il massimo = raffrescamento (ombreggiatura attiva). In mezzo = neutro (si mantiene la posizione attuale).",
    settings_comfort_hysteresis: "Isteresi",
    settings_comfort_hysteresis_hint: "Margine di temperatura ai limiti del comfort per evitare continui cambi di modalità (es. 1.0 = la modalità cambia solo un grado oltre la soglia).",
    settings_threshold_hysteresis: "Margine di soglia",
    settings_threshold_hysteresis_hint: "Zona morta per le condizioni \"temperatura sopra/sotto\". Una condizione diventa vera solo sopra soglia + margine e falsa solo sotto soglia - margine, così un sensore esterno che oscilla sulla soglia non cambia la regola a ogni lettura. 0 disattiva il margine.",
    settings_house_rotation: "Orientamento della zona giorno (gradi)",
    settings_house_rotation_hint: "Direzione della bussola verso cui è rivolta la zona giorno, il lato della casa disegnato con il trattino spesso (0 = nord, 90 = est, 180 = sud, 270 = ovest). Le facciate impostate su un lato della casa la seguono. Trascina la casa nella bussola, tieni premuto Maiusc per scattare a 45°.",
    settings_house_rotation_reset: "Reimposta",
    settings_section_general: "Generale",
    settings_accent_color: "Colore d'accento",
    settings_accent_color_hint: "Colore di cursori, interruttori, pulsanti, schede e link in questo pannello. I colori di stato restano invariati.",
    settings_accent_theme: "Colore del tema",
    settings_background: "Sfondo",
    settings_background_hint: "Sfondo grigio di questo pannello, con testo chiaro. Il tema segue Home Assistant.",
    settings_background_theme: "Tema",
    settings_background_grey: "Grigio",
    settings_slider_step: "Risoluzione dei cursori (%)",
    settings_slider_step_hint: "Passo dei cursori di posizione nella scheda Tapparelle, da 1 a 25. 0% e 100% si possono sempre scegliere.",
    settings_section_house: "Casa",
    settings_section_facades: "Facciate",
    param_duration: "Durata (min)",
    param_unlimited: "nessun limite",
    cond_window: "Prossima finestra: {start} – {end}",
    cond_window_from: "Prossimo inizio: {start}",
    settings_section_sensors: "Sensori",
    settings_section_comfort: "Comfort",
    settings_section_automation: "Automazione",
    settings_pause_duration: "Durata predefinita della pausa (min)",
    settings_pause_duration_hint: "Per quanto tempo l'automazione resta in pausa dopo un comando manuale. 0 = pausa fino al prossimo evento (cambio di regola). Si può cambiare per ogni tapparella.",
    settings_lock_position: "Posizione di blocco predefinita",
    settings_lock_position_hint: "Posizione da raggiungere quando la finestra è aperta (100 = completamente aperta). Si può cambiare per ogni tapparella.",
    settings_lock_tilt_position: "Inclinazione di blocco predefinita",
    settings_lock_tilt_position_hint: "Inclinazione quando la finestra è aperta. Lascia vuoto per non controllare l'inclinazione.",
    settings_vent_position: "Posizione di ventilazione predefinita",
    settings_vent_position_hint: "Posizione da raggiungere quando la finestra è a ribalta (es. 30 per lasciare uno spiraglio). Si può cambiare per ogni tapparella.",
    settings_vent_tilt_position: "Inclinazione di ventilazione predefinita",
    settings_vent_tilt_position_hint: "Inclinazione quando la finestra è a ribalta. Lascia vuoto per non controllare l'inclinazione.",
    settings_min_position_change: "Variazione minima di posizione predefinita (%)",
    settings_min_position_change_hint: "Differenza minima di posizione, in percentuale, per avviare un movimento. Si può cambiare per ogni tapparella.",
    settings_min_time: "Tempo minimo predefinito tra due cambi (s)",
    settings_min_time_hint: "Secondi minimi tra due cambi di posizione (protezione del motore). Si può cambiare per ogni tapparella.",
    settings_command_stagger: "Ritardo tra i comandi (s)",
    settings_command_stagger_hint: "Ritardo in secondi tra i comandi quando più tapparelle si muovono insieme. Consigliato 0.3-0.5 per i sistemi radio (Z-Wave, Zigbee). 0 = nessun ritardo.",
    settings_logbook_enabled: "Scrivi nel registro eventi",
    settings_logbook_enabled_hint: "Registra nel registro eventi di Home Assistant i movimenti delle tapparelle, blocco/sblocco, pausa/ripresa e protezione dal vento.",
    settings_update_check_enabled: "Controlla gli aggiornamenti",
    settings_update_check_enabled_hint: "All'apertura del pannello, interroga una volta l'API pubblica di GitHub per l'ultima versione e mostra un avviso di aggiornamento. Disattiva per evitare qualsiasi richiesta verso GitHub.",
    settings_current_value: "Attuale",
    settings_validation_min_max: "Il minimo deve essere inferiore al massimo",
    settings_workday_sensor: "Sensore giorni lavorativi",
    settings_workday_hint: "Sensore binario per riconoscere i giorni lavorativi (es. integrazione Workday di HA). Usato dalla condizione \"giorno lavorativo\" nelle regole.",
    settings_section_wind: "Protezione dal vento",
    settings_wind_hint: "Funzione di sicurezza: alza tutte le tapparelle quando la velocità del vento supera la soglia. Si disattiva quando la velocità scende sotto la soglia meno l'isteresi.",
    settings_wind_sensor: "Sensore velocità del vento",
    settings_wind_threshold: "Soglia (attivazione)",
    settings_wind_hysteresis: "Isteresi (differenza di disattivazione)",
    settings_section_solar: "Ombreggiatura preventiva",
    settings_solar_hint: "Sensore di radiazione solare (es. potenza FV in W, irraggiamento in W/m² o illuminamento in lux). Quando la soglia viene superata, l'ombreggiatura parte anche dentro la zona di comfort.",
    settings_solar_sensor: "Sensore di intensità solare",
    settings_solar_threshold: "Soglia di intensità solare",
    settings_solar_threshold_hint: "L'ombreggiatura parte dentro la zona di comfort quando questo valore viene superato.",
    settings_solar_hysteresis: "Margine di soglia",
    settings_solar_hysteresis_hint: "Zona morta nell'unità del sensore. L'ombreggiatura parte sopra soglia + margine e si ferma solo sotto soglia - margine, così un sensore che oscilla sulla soglia non la attiva a ogni lettura. 0 disattiva il margine.",
    settings_solar_short: "Sole:",
    status_auto: "Auto",
    status_paused: "In pausa",
    pause_next_event: "fino al prossimo evento",
    cover_sort: "Ordina per",
    cover_sort_reverse: "Ordine inverso",
    cover_current_rule: "Ora",
    cover_next_rule: "Poi",
    cover_waiting_rule: "Oppure",
    cover_waiting_when: "quando",
    forecast_tomorrow: "domani",
    forecast_hint: "Ora prevista da orologio, sole e calendario dei giorni lavorativi, se le altre condizioni restano come adesso.",
    forecast_calendar_missing: "Festività non considerate: nessun calendario dei giorni lavorativi per una condizione di giorno lavorativo.",
    cover_slider_hint: "Muovere una tapparella da qui conta come comando manuale e mette in pausa la sua automazione.",
    status_manual: "Manuale",
    status_locked: "Bloccata",
    status_venting: "In ventilazione",
    status_wind_protected: "Protetta dal vento",
    weather_sunny: "Soleggiato",
    weather_cloudy: "Nuvoloso",
    weather_partlycloudy: "Parzialmente nuvoloso",
    weather_rainy: "Pioggia",
    weather_pouring: "Pioggia forte",
    weather_snowy: "Neve",
    weather_snowy_rainy: "Nevischio",
    weather_windy: "Ventoso",
    weather_windy_variant: "Ventoso e nuvoloso",
    weather_fog: "Nebbia",
    weather_hail: "Grandine",
    weather_lightning: "Fulmini",
    weather_lightning_rainy: "Temporale",
    weather_exceptional: "Maltempo eccezionale",
    weather_clear_night: "Notte serena",
    weather_unknown: "Sconosciuto",
    info_sun_title: "Posizione del sole (azimut / elevazione)",
    info_outdoor_title: "Temperatura esterna",
    info_solar_title: "Intensità solare",
    info_solar_exceeded_title: "Intensità solare sopra la soglia - ombreggiatura preventiva attiva",
    rule_active_for: "Attiva per",
    rule_covers_count: "tapparella/e",
    rule_inactive: "Non corrisponde",
    master_enabled: "Automazione",
    master_enabled_hint: "Blocco e ventilazione restano attivi anche con l'automazione disattivata.",
    log_time: "Ora",
    log_event: "Evento",
    log_cover: "Tapparella",
    log_message: "Dettagli",
    log_type_position: "Posizione",
    log_type_status: "Stato",
    log_type_rule: "Regola",
    log_type_wind: "Vento",
    log_loading: "Caricamento del registro...",
    log_empty: "Nessuna voce nel registro degli ultimi 3 giorni.",
    log_filter_all: "Tutti",
    log_clear: "Cancella registro",
    log_clear_confirm: "Eliminare tutte le voci del registro?",
    settings_section_backup: "Backup",
    settings_backup_hint: "Esporta l'intera configurazione in un file JSON. L'importazione sostituisce tutte le impostazioni, tapparelle, facciate, regole e scenari.",
    settings_export: "Esporta configurazione",
    settings_import: "Importa configurazione",
    settings_import_confirm: "Questo sostituirà l'intera configurazione. Continuare?",
    settings_import_success: "Configurazione importata con successo.",
    settings_import_error: "Importazione non riuscita",
    settings_export_error: "Esportazione non riuscita",
    settings_language: "Lingua",
    settings_language_hint: "Lingua di questo pannello. Automatica segue la lingua di Home Assistant.",
    settings_language_auto: "Automatica (come Home Assistant)",
  },
  es: {
    title: "Shutter Matic",
    version_link_title: "Abrir las notas de la versión en GitHub",
    update_badge_title: "Actualización disponible - abrir las notas de la versión en GitHub",
    tabs: { covers: "Persianas", facades: "Fachadas", rules: "Reglas", scenarios: "Escenarios", settings: "Ajustes", log: "Registro" },
    nav_label: "Secciones",
    loading: "Cargando la configuración...",
    error_load: "No se pudo cargar la configuración.",
    retry: "Reintentar",
    saved: "Guardado",
    save: "Guardar",
    cancel: "Cancelar",
    delete: "Eliminar",
    confirm_delete: "¿Eliminar de verdad?",
    add: "Añadir",
    edit: "Editar",
    close: "Cerrar",
    none: "Ninguno",
    enabled: "Activada",
    active: "Activo",
    activate: "Activar",
    name: "Nombre",
    cover_facade: "Fachada",
    cover_facade_hint: "Determina qué reglas de fachada se aplican a esta persiana.",
    cover_status: "Estado",
    cover_pause_duration: "Duración de la pausa (min)",
    cover_pause_duration_hint: "Cuánto tiempo se pausa la automatización tras un manejo manual. 0 = pausa hasta el próximo evento (cambio de regla). Vacío = valor global.",
    cover_indoor_temp: "Sensor de temperatura interior",
    cover_indoor_temp_hint: "Sensor propio de la persiana para el modo confort. Sustituye al sensor global.",
    cover_lock_sensor: "Sensor de bloqueo",
    cover_lock_sensor_hint: "Contacto de la ventana. Con la ventana abierta, la persiana va a la posición de bloqueo (seguridad).",
    cover_lock_position: "Posición de bloqueo",
    cover_lock_position_hint: "Posición de destino con la ventana abierta. Vacío = valor global.",
    cover_vent_sensor: "Sensor de ventilación",
    cover_vent_sensor_hint: "Contacto de ventana oscilante. Con la ventana inclinada, la persiana va a la posición de ventilación.",
    cover_vent_position: "Posición de ventilación",
    cover_vent_position_hint: "Posición de destino con la ventana inclinada. Vacío = valor global.",
    cover_comfort_min: "Temp. confort mín.",
    cover_comfort_max: "Temp. confort máx.",
    cover_comfort_hint: "Rango de confort por habitación. Vacío = valores globales de los ajustes.",
    cover_preemptive_shading: "Sombreado preventivo activado",
    cover_preemptive_shading_hint: "Si está activado, el sensor solar global puede iniciar el sombreado dentro de la zona de confort. Desactívalo en habitaciones donde se quiera calentar rápido (p. ej. el baño).",
    cover_inverted: "Invertida",
    cover_inverted_hint: "Actívalo si 100% significa cerrada (motor con el sentido invertido).",
    cover_lock_tilt: "Inclinación de bloqueo",
    cover_vent_tilt: "Inclinación de ventilación",
    cover_inverted_tilt: "Inclinación invertida",
    cover_min_pos_change: "Cambio mínimo de posición",
    cover_min_pos_change_hint: "Diferencia mínima de posición para iniciar un movimiento. Vacío = valor global.",
    cover_min_time: "Tiempo mínimo entre cambios (s)",
    cover_min_time_hint: "Segundos mínimos entre cambios de posición. Vacío = valor global.",
    cover_section_base: "General",
    cover_section_sensors: "Sensores",
    cover_section_advanced: "Avanzado",
    cover_section_tilt: "Inclinación",
    cover_auto_enabled: "Automatización activada",
    cover_temp: "Temp.",
    cover_current_pos: "Actual",
    cover_target_pos: "Objetivo",
    cover_position: "Posición",
    cover_position_target_label: "Objetivo",
    cover_hysteresis_position: "Cambio de posición demasiado pequeño",
    cover_hysteresis_time: "Demasiado pronto desde el último cambio",
    cover_rule: "Regla",
    cover_no_rule: "–",
    cover_resume: "Reanudar",
    cover_goto_rule: "Abrir la regla",
    cover_remove: "Quitar persiana",
    rule_next_event: "Próximo evento",
    rule_next_active: "Activa ahora",
    rule_next_if: "si",
    rule_next_or: "o",
    rule_next_scenario_off: "Desactivada en el escenario actual",
    cover_auto_switch: "Automatización de esta persiana",
    cover_auto_off: "Automatización apagada: ninguna regla mueve esta persiana. El bloqueo, la ventilación y la protección contra el viento siguen activos.",
    cover_sort_manual: "Manual",
    cover_drag: "Arrastrar para mover",
    cover_unsaved: "Cambios sin guardar: {n}",
    cover_no_changes: "Sin cambios",
    cover_saving: "Guardando…",
    cover_save_failed: "No guardado:",
    cover_discard: "Descartar",
    cover_save_confirm: "¿Guardar estos cambios para {name}?",
    cover_save_ok: "Sí, guardar",
    rule_save_confirm: "¿Guardar los cambios de la regla \"{name}\"?",
    scenario_save_confirm: "¿Guardar los cambios del escenario \"{name}\"?",
    facade_save_confirm: "¿Guardar los cambios de la fachada \"{name}\"?",
    settings_save_confirm: "¿Guardar estos ajustes?",
    scenario_unsaved: "Cambios sin guardar",
    info_workday: "Día laborable",
    info_weekend: "Fin de semana",
    info_holiday: "Festivo",
    info_next_holiday: "próximo festivo {date}",
    info_workday_title: "Hoy según el sensor de días laborables, y el próximo festivo de lunes a viernes",
    cover_keep: "Conservar esta persiana",
    cover_remove_pending: "Esta persiana se quitará al pulsar Guardar.",
    cover_remove_confirm: "¿Quitar {name} de Shutter Matic? Se perderán sus ajustes.",
    cover_remove_ok: "Sí, quitar",
    value_on: "on",
    value_off: "off",
    value_default: "predeterminado",
    cover_last_change: "Último cambio",
    cover_just_now: "ahora mismo",
    time_ago_min: "hace {n} min",
    time_ago_h: "hace {n} h",
    time_ago_h_m: "hace {h} h {m} min",
    show_hint: "Mostrar ayuda",
    comfort_cooling: "Refrigeración",
    comfort_heating: "Calefacción",
    comfort_neutral: "Neutro",
    cover_add: "Añadir persianas",
    facade_direction: "Lado",
    facade_direction_hint: "Izquierda y derecha se entienden mirando la casa desde fuera, hacia la zona de día.",
    facade_azimuth_start: "Acimut inicial",
    facade_azimuth_end: "Acimut final",
    facade_azimuth_hint: "Rumbos reales de la brújula en los que el sol entra y sale de esta fachada.",
    facade_min_elevation: "Elevación mín.",
    facade_min_elevation_hint: "Elevación mínima del sol para que esta fachada cuente como expuesta al sol.",
    facade_covers: "Persianas asignadas",
    facade_add: "Añadir fachada",
    facade_no_covers: "Ninguna persiana asignada",
    facade_sun_active: "Sol en la fachada",
    facade_dir_north: "Parte trasera",
    facade_dir_east: "Lado derecho",
    facade_dir_south: "Zona de día",
    facade_dir_west: "Lado izquierdo",
    facade_facing: "Orientada hacia",
    facade_width: "Amplitud",
    facade_width_hint: "Cuán ancha es la fachada, en grados. El sol cuenta como sobre la fachada mientras esté, como mucho, a la mitad de este valor de la dirección hacia la que mira. Más ancha = el sol cuenta antes y durante más tiempo.",
    facade_advanced: "Rango de acimut exacto",
    facade_range_text: "De {start}° a {end}° ({width}° de amplitud).",
    facade_sun_today: "Hoy el sol está en esta fachada de {entry} a {exit}.",
    facade_sun_never: "Hoy el sol no llega a esta fachada.",
    house_sides_title: "Lados de la casa",
    house_sides_hint: "Cada lado gira con la casa. Una fachada asignada a un lado de la casa sigue su rango. El nombre y la amplitud se cambian aquí; un lado sin nombre usa el nombre predeterminado. Izquierda y derecha se entienden mirando la casa desde fuera, hacia la zona de día.",
    facade_mode_side: "Lado de la casa",
    facade_mode_custom: "Orientación personalizada",
    facade_mode_side_note: "Sigue la casa: al girar la casa o cambiar la amplitud del lado en Ajustes > Casa, esta fachada lo sigue.",
    facade_mode_custom_note: "Tiene su propia dirección y amplitud, que no cambian al girar la casa.",
    rule_priority: "Prioridad",
    rule_target_pos: "Posición objetivo",
    rule_target_pos_hint: "Posición de la persiana cuando se cumple esta regla (0 = cerrada, 100 = totalmente abierta).",
    rule_target_tilt: "Inclinación objetivo",
    rule_cover_positions: "Posiciones por persiana",
    rule_cover_positions_hint: "Déjalo vacío para usar la posición objetivo de la regla.",
    rule_cover_positions_count: "con posición propia",
    rule_cover_pos_label: "Posición",
    rule_cover_tilt_label: "Inclinación",
    rule_operator: "Operador de condiciones",
    rule_operator_hint: "Y = deben cumplirse todas las condiciones. O = basta con una.",
    rule_operator_and: "Y (deben cumplirse todas)",
    rule_operator_or: "O (basta con una)",
    rule_operator_and_short: "Y",
    rule_operator_or_short: "O",
    rule_conditions: "Condiciones",
    rule_facades: "Fachadas",
    rule_covers: "Persianas",
    rule_assignment_hint: "Limita esta regla a ciertas fachadas o persianas. Vacío = se aplica a todas las persianas.",
    rule_add: "Añadir regla",
    rule_new: "Nueva regla",
    rule_run: "Ejecutar ahora",
    rule_shortcut: "Atajo en Persianas",
    rule_shortcut_none: "Ninguno",
    rule_shortcut_with: "Con condiciones",
    rule_shortcut_without: "Sin condiciones",
    rule_run_title_with: "Acción manual con comprobación de la regla: {name}",
    rule_run_title_without: "Acción manual sin comprobación de la regla: {name}",
    rule_run_mode_with: "con comprobación de la regla",
    rule_run_mode_without: "sin comprobación de la regla",
    rule_run_hint_with: "Mueve las persianas cuyas condiciones se cumplen ahora.",
    rule_run_hint_without: "Mueve las persianas digan lo que digan las condiciones.",
    rule_run_col_cover: "Persiana",
    rule_run_col_result: "Resultado",
    cover_run_rules: "Ejecutar regla:",
    settings_slider_drag_only: "Mover los deslizadores solo por el pomo",
    settings_slider_drag_only_hint: "Un toque o clic en otra parte del deslizador de posición no hace nada, así una persiana no se mueve por error.",
    rule_run_pause_timed: "Las persianas que la automatización llevaría a otra posición quedan en pausa {minutes} min.",
    rule_run_pause_event: "Las persianas que la automatización llevaría a otra posición quedan en pausa hasta el próximo evento.",
    rule_run_unsaved: "Los cambios sin guardar no se incluyen.",
    rule_run_skipped: "No movidas:",
    rule_run_failed: "No se pudo ejecutar la regla: ",
    rule_run_pause_own: "Las persianas que la automatización llevaría a otra posición quedan en pausa como tras un manejo manual (algunas tienen su propia duración de pausa).",
    rule_run_no_covers: "Esta regla no tiene ninguna persiana que mover.",
    rule_run_reason_wind: "protección contra el viento",
    rule_run_reason_locked: "ventana abierta",
    rule_run_reason_automation_off: "automatización apagada",
    rule_run_reason_unavailable: "no disponible",
    rule_run_reason_conditions: "condiciones no cumplidas",
    rule_warn_matches_none: "Sin condiciones y sin fachada ni persiana seleccionada: la automatización nunca aplica esta regla.",
    rule_name_required: "Introduce un nombre para la regla.",
    rule_save_applies: "La regla tiene efecto de inmediato y puede mover persianas.",
    rule_warn_no_conditions: "Sin condiciones: la regla se aplica siempre.",
    rule_warn_all_covers: "Sin fachada ni persiana seleccionada: la regla se aplica a todas las persianas.",
    rule_duplicate: "Duplicar",
    rule_copy_suffix: "(copia)",
    rule_add_condition: "Añadir condición",
    rule_no_conditions: "Sin condiciones",
    rule_reorder_hint: "Arrastra para reordenar. Si se cumplen varias reglas, gana la de arriba.",
    rule_drag_handle: "Arrastrar para reordenar",
    cond_sun_on_facade: "Sol en la fachada",
    cond_sun_elevation_above: "Elevación del sol por encima de",
    cond_sun_elevation_below: "Elevación del sol por debajo de",
    cond_temperature_above: "Temperatura exterior por encima de",
    cond_temperature_below: "Temperatura exterior por debajo de",
    cond_temperature_comfort: "Confort térmico",
    cond_time_between: "Hora entre",
    cond_time_after_sunrise: "Hora después del amanecer",
    cond_time_after_sunset: "Hora después del atardecer",
    cond_time_before_sunrise: "Hora antes del amanecer",
    cond_time_before_sunset: "Hora antes del atardecer",
    cond_state_is: "El estado es",
    cond_numeric_state: "Valor numérico",
    cond_weather_is: "El tiempo es",
    cond_day_of_week: "Día de la semana",
    cond_workday: "Sensor de días laborables",
    param_elevation: "Elevación",
    param_temperature: "Temperatura",
    param_start_time: "Hora de inicio",
    param_end_time: "Hora de fin",
    param_offset: "Desfase (min)",
    param_entity_id: "ID de entidad",
    param_entity_search: "Buscar nombre o ID de entidad…",
    param_state: "Estado",
    param_operator: "Comparación",
    param_value: "Valor",
    param_hysteresis: "Margen",
    opt_above: "por encima",
    opt_below: "por debajo",
    param_weather: "Condición meteorológica",
    param_mode: "Modo",
    param_days: "Días",
    param_select_type: "Elige el tipo de condición",
    cond_preview_active: "se cumple",
    cond_preview_inactive: "no se cumple",
    cond_preview_context: "depende del contexto",
    day_mon: "Lun",
    day_tue: "Mar",
    day_wed: "Mié",
    day_thu: "Jue",
    day_fri: "Vie",
    day_sat: "Sáb",
    day_sun: "Dom",
    opt_on: "On (día laborable)",
    opt_off: "Off (día no laborable)",
    opt_cooling: "Refrigeración",
    opt_heating: "Calefacción",
    scenario_add: "Añadir escenario",
    scenario_icon: "Icono",
    scenario_icon_custom: "Icono MDI personalizado",
    scenario_icon_custom_hint: "Introduce el nombre de cualquier icono de Material Design (p. ej. mdi:lightbulb). La lista completa está en materialdesignicons.com.",
    scenario_no_rules: "No hay reglas configuradas",
    settings_outdoor_temp: "Sensor de temperatura exterior",
    settings_outdoor_temp_short: "Exterior:",
    settings_outdoor_temp_hint: "Se usa en las condiciones de temperatura de las reglas (temperatura por encima/por debajo).",
    settings_indoor_temp: "Sensor de temperatura interior (global)",
    settings_indoor_temp_hint: "Alternativa para las persianas sin sensor interior propio. Se usa para el modo confort y para las decisiones de sombreado.",
    settings_weather: "Entidad del tiempo",
    settings_weather_hint: "Se usa en las condiciones meteorológicas de las reglas (p. ej. sombrear solo con sol).",
    settings_comfort_min: "Temp. confort mín.",
    settings_comfort_max: "Temp. confort máx.",
    settings_comfort_hint: "Define el rango de confort. Por debajo del mínimo = calefacción (sin sombreado, se aprovecha el calor del sol). Por encima del máximo = refrigeración (sombreado activo). Entre ambos = neutro (se mantiene la posición actual).",
    settings_comfort_hysteresis: "Histéresis",
    settings_comfort_hysteresis_hint: "Margen de temperatura en los límites del confort para evitar cambios constantes de modo (p. ej. 1.0 = el modo solo cambia un grado más allá del umbral).",
    settings_threshold_hysteresis: "Margen del umbral",
    settings_threshold_hysteresis_hint: "Zona muerta para las condiciones \"temperatura por encima/por debajo\". Una condición pasa a cierta solo por encima de umbral + margen y a falsa solo por debajo de umbral - margen, así un sensor exterior que oscila en el umbral no cambia la regla en cada lectura. 0 desactiva el margen.",
    settings_house_rotation: "Orientación de la zona de día (grados)",
    settings_house_rotation_hint: "Dirección de la brújula hacia la que mira la zona de día, el lado de la casa dibujado con la línea gruesa (0 = norte, 90 = este, 180 = sur, 270 = oeste). Las fachadas asignadas a un lado de la casa la siguen. Arrastra la casa en la brújula; mantén Mayús para ajustar de 45° en 45°.",
    settings_house_rotation_reset: "Restablecer",
    settings_section_general: "General",
    settings_accent_color: "Color de acento",
    settings_accent_color_hint: "Color de deslizadores, interruptores, botones, pestañas y enlaces de este panel. Los colores de estado no cambian.",
    settings_accent_theme: "Color del tema",
    settings_background: "Fondo",
    settings_background_hint: "Fondo gris de este panel, con texto claro. El tema sigue a Home Assistant.",
    settings_background_theme: "Tema",
    settings_background_grey: "Gris",
    settings_slider_step: "Resolución de los deslizadores (%)",
    settings_slider_step_hint: "Paso de los deslizadores de posición en la pestaña Persianas, de 1 a 25. 0% y 100% siempre se pueden elegir.",
    settings_section_house: "Casa",
    settings_section_facades: "Fachadas",
    param_duration: "Duración (min)",
    param_unlimited: "sin límite",
    cond_window: "Próxima ventana: {start} – {end}",
    cond_window_from: "Próximo inicio: {start}",
    settings_section_sensors: "Sensores",
    settings_section_comfort: "Confort",
    settings_section_automation: "Automatización",
    settings_pause_duration: "Duración predeterminada de la pausa (min)",
    settings_pause_duration_hint: "Cuánto tiempo se pausa la automatización tras un manejo manual. 0 = pausa hasta el próximo evento (cambio de regla). Se puede cambiar en cada persiana.",
    settings_lock_position: "Posición de bloqueo predeterminada",
    settings_lock_position_hint: "Posición de destino con la ventana abierta (100 = totalmente abierta). Se puede cambiar en cada persiana.",
    settings_lock_tilt_position: "Inclinación de bloqueo predeterminada",
    settings_lock_tilt_position_hint: "Inclinación con la ventana abierta. Déjalo vacío para no controlar la inclinación.",
    settings_vent_position: "Posición de ventilación predeterminada",
    settings_vent_position_hint: "Posición de destino con la ventana inclinada (p. ej. 30 para dejar una rendija). Se puede cambiar en cada persiana.",
    settings_vent_tilt_position: "Inclinación de ventilación predeterminada",
    settings_vent_tilt_position_hint: "Inclinación con la ventana inclinada. Déjalo vacío para no controlar la inclinación.",
    settings_min_position_change: "Cambio mínimo de posición predeterminado (%)",
    settings_min_position_change_hint: "Diferencia mínima de posición, en porcentaje, para iniciar un movimiento. Se puede cambiar en cada persiana.",
    settings_min_time: "Tiempo mínimo predeterminado entre cambios (s)",
    settings_min_time_hint: "Segundos mínimos entre cambios de posición (protección del motor). Se puede cambiar en cada persiana.",
    settings_command_stagger: "Retardo entre comandos (s)",
    settings_command_stagger_hint: "Retardo en segundos entre comandos cuando varias persianas se mueven a la vez. Recomendado 0.3-0.5 para sistemas por radio (Z-Wave, Zigbee). 0 = sin retardo.",
    settings_logbook_enabled: "Escribir en el diario",
    settings_logbook_enabled_hint: "Registra en el diario de Home Assistant los movimientos de las persianas, bloqueo/desbloqueo, pausa/reanudación y protección contra el viento.",
    settings_update_check_enabled: "Buscar actualizaciones",
    settings_update_check_enabled_hint: "Al abrir el panel, consulta una vez la API pública de GitHub para ver la última versión y muestra un aviso de actualización. Desactívalo para evitar cualquier petición a GitHub.",
    settings_current_value: "Actual",
    settings_validation_min_max: "El mínimo debe ser menor que el máximo",
    settings_workday_sensor: "Sensor de días laborables",
    settings_workday_hint: "Sensor binario para detectar días laborables (p. ej. la integración Workday de HA). Lo usa la condición \"día laborable\" de las reglas.",
    settings_section_wind: "Protección contra el viento",
    settings_wind_hint: "Función de seguridad: sube todas las persianas cuando la velocidad del viento supera el umbral. Se desactiva cuando la velocidad baja del umbral menos la histéresis.",
    settings_wind_sensor: "Sensor de velocidad del viento",
    settings_wind_threshold: "Umbral (activación)",
    settings_wind_hysteresis: "Histéresis (diferencia de desactivación)",
    settings_section_solar: "Sombreado preventivo",
    settings_solar_hint: "Sensor de radiación solar (p. ej. potencia FV en W, irradiancia en W/m² o iluminancia en lux). Al superar el umbral, el sombreado empieza también dentro de la zona de confort.",
    settings_solar_sensor: "Sensor de intensidad solar",
    settings_solar_threshold: "Umbral de intensidad solar",
    settings_solar_threshold_hint: "El sombreado empieza dentro de la zona de confort cuando se supera este valor.",
    settings_solar_hysteresis: "Margen del umbral",
    settings_solar_hysteresis_hint: "Zona muerta en la unidad del propio sensor. El sombreado empieza por encima de umbral + margen y se detiene solo por debajo de umbral - margen, así un sensor que oscila en el umbral no lo activa en cada lectura. 0 desactiva el margen.",
    settings_solar_short: "Sol:",
    status_auto: "Auto",
    status_paused: "En pausa",
    pause_next_event: "hasta el próximo evento",
    cover_sort: "Ordenar por",
    cover_sort_reverse: "Orden inverso",
    cover_current_rule: "Ahora",
    cover_next_rule: "Luego",
    cover_waiting_rule: "O",
    cover_waiting_when: "cuando",
    forecast_tomorrow: "mañana",
    forecast_hint: "Hora prevista según el reloj, el sol y el calendario de días laborables, si las demás condiciones siguen como ahora.",
    forecast_calendar_missing: "Festivos no considerados: no hay calendario de días laborables para una condición de día laborable.",
    cover_slider_hint: "Mover una persiana desde aquí cuenta como manejo manual y pausa su automatización.",
    status_manual: "Manual",
    status_locked: "Bloqueada",
    status_venting: "Ventilando",
    status_wind_protected: "Protegida del viento",
    weather_sunny: "Soleado",
    weather_cloudy: "Nublado",
    weather_partlycloudy: "Parcialmente nublado",
    weather_rainy: "Lluvia",
    weather_pouring: "Lluvia intensa",
    weather_snowy: "Nieve",
    weather_snowy_rainy: "Aguanieve",
    weather_windy: "Ventoso",
    weather_windy_variant: "Ventoso y nublado",
    weather_fog: "Niebla",
    weather_hail: "Granizo",
    weather_lightning: "Rayos",
    weather_lightning_rainy: "Tormenta",
    weather_exceptional: "Tiempo severo",
    weather_clear_night: "Noche despejada",
    weather_unknown: "Desconocido",
    info_sun_title: "Posición del sol (acimut / elevación)",
    info_outdoor_title: "Temperatura exterior",
    info_solar_title: "Intensidad solar",
    info_solar_exceeded_title: "Intensidad solar por encima del umbral - sombreado preventivo activo",
    rule_active_for: "Activa para",
    rule_covers_count: "persiana(s)",
    rule_inactive: "No se cumple",
    master_enabled: "Automatización",
    master_enabled_hint: "El bloqueo y la ventilación siguen activos aunque la automatización esté desactivada.",
    log_time: "Hora",
    log_event: "Evento",
    log_cover: "Persiana",
    log_message: "Detalles",
    log_type_position: "Posición",
    log_type_status: "Estado",
    log_type_rule: "Regla",
    log_type_wind: "Viento",
    log_loading: "Cargando el registro...",
    log_empty: "No hay entradas en el registro de los últimos 3 días.",
    log_filter_all: "Todos",
    log_clear: "Borrar registro",
    log_clear_confirm: "¿Eliminar todas las entradas del registro?",
    settings_section_backup: "Copia de seguridad",
    settings_backup_hint: "Exporta toda la configuración a un archivo JSON. La importación sustituye todos los ajustes, persianas, fachadas, reglas y escenarios.",
    settings_export: "Exportar configuración",
    settings_import: "Importar configuración",
    settings_import_confirm: "Esto sustituirá toda la configuración. ¿Continuar?",
    settings_import_success: "Configuración importada correctamente.",
    settings_import_error: "Error al importar",
    settings_export_error: "Error al exportar",
    settings_language: "Idioma",
    settings_language_hint: "Idioma de este panel. Automático sigue el idioma de Home Assistant.",
    settings_language_auto: "Automático (como Home Assistant)",
  }
};

/* ============================================================
 * Condition type metadata
 * ============================================================ */
const CONDITION_TYPES = [
  "sun_on_facade", "sun_elevation_above", "sun_elevation_below",
  "temperature_above", "temperature_below", "temperature_comfort",
  "time_between", "time_after_sunrise", "time_after_sunset",
  "time_before_sunrise", "time_before_sunset",
  "state_is", "numeric_state", "weather_is", "day_of_week", "workday"
];

const CONDITION_PARAMS = {
  sun_on_facade: [],
  sun_elevation_above: [{ key: "elevation", type: "number", default: 10, step: 0.5 }],
  sun_elevation_below: [{ key: "elevation", type: "number", default: 60, step: 0.5 }],
  temperature_above: [{ key: "temperature", type: "number", default: 25 }],
  temperature_below: [{ key: "temperature", type: "number", default: 15 }],
  temperature_comfort: [{ key: "mode", type: "select", options: ["cooling", "heating"], default: "cooling" }],
  time_between: [
    { key: "start_time", type: "time", default: "08:00" },
    { key: "end_time", type: "time", default: "20:00" }
  ],
  time_after_sunrise: [{ key: "offset", type: "number", default: 0 }, { key: "duration", type: "number", default: "", optional: true }],
  time_after_sunset: [{ key: "offset", type: "number", default: 0 }, { key: "duration", type: "number", default: "", optional: true }],
  time_before_sunrise: [{ key: "offset", type: "number", default: 0 }],
  time_before_sunset: [{ key: "offset", type: "number", default: -60 }],
  state_is: [
    { key: "entity_id", type: "entity", default: "" },
    { key: "state", type: "text", default: "on" }
  ],
  numeric_state: [
    { key: "entity_id", type: "entity", default: "" },
    { key: "operator", type: "select", options: ["above", "below"], default: "above" },
    { key: "value", type: "number", default: 0 },
    { key: "hysteresis", type: "number", default: 0, step: 0.1 }
  ],
  weather_is: [{ key: "weather", type: "multiselect", options: ["sunny", "cloudy", "partlycloudy", "rainy", "snowy", "windy", "fog", "clear-night"], default: ["sunny"] }],
  day_of_week: [{ key: "days", type: "dayselect", default: ["mon","tue","wed","thu","fri"] }],
  workday: [{ key: "state", type: "select", options: ["on", "off"], default: "on" }]
};

// Condition types that depend on a cover/facade context and cannot be
// evaluated in the editor preview (mirrors engine _CONTEXT_DEPENDENT_TYPES).
const CONTEXT_DEPENDENT_TYPES = ["sun_on_facade", "temperature_comfort"];

// Lock/vent position and tilt fields (cover sheet and settings): the WS
// schemas reject values outside 0-100, so inputs are clamped before saving.
const POSITION_FIELDS = new Set(["lock_position", "vent_position", "lock_tilt_position", "vent_tilt_position"]);

// The four sides of the house. Offsets are the bearing of each side from the
// living area, clockwise; the default name of a side is the one it had before
// facades could follow the house.
const HOUSE_SIDES = ["living", "right", "back", "left"];
const SIDE_OFFSETS = { living: 0, right: -90, back: 180, left: 90 };
const SIDE_NAME_KEYS = { living: "facade_dir_south", right: "facade_dir_east", back: "facade_dir_north", left: "facade_dir_west" };
/* ============================================================
 * Styles
 * ============================================================ */
const PANEL_STYLES = `
  :host {
    display: block;
    font-family: var(--paper-font-body1_-_font-family, Roboto, Noto, sans-serif);
    color: var(--primary-text-color, #212121);
    --ca-primary: var(--primary-color, #03a9f4);
    accent-color: var(--ca-primary);
    /* Semantic role aliases (do not change values, just clarify intent at call site):
       --ca-action  = interactive UI (buttons, tabs, toggles, links) -> follows HA theme primary
       --ca-active  = "this is running right now" status (active rule, active scenario) -> green
       --ca-warning = transient warning (paused, threshold exceeded) -> orange
       --ca-danger  = blocked/protective state (locked, wind protection) -> red
       --ca-info    = neutral info / cool indicator (manual, venting, cooling) -> blue */
    --ca-action: var(--ca-primary);
    --ca-active: var(--ca-success-strong, #4caf50);
    --ca-card-bg: var(--ha-card-background, var(--card-background-color, #fff));
    --ca-border: var(--divider-color, #e0e0e0);
    --ca-secondary-text: var(--secondary-text-color, #727272);
    --ca-error: var(--error-color, #db4437);
    --ca-success: var(--success-color, #43a047);
    --ca-success-strong: #4caf50;
    --ca-warning: var(--warning-color, #e67e22);
    --ca-info: var(--info-color, #2196f3);
    --ca-danger: var(--state-icon-error-color, #c62828);
    --ca-danger-bg: #fce4ec;
    --ca-sun: var(--ca-sun-color, #f9a825);
    --ca-sun-outline: var(--ca-sun-outline-color, #F57F17);
    --ca-radius: 12px;
    --ca-shadow: 0 2px 8px rgba(0,0,0,0.08);
    --ca-transition: 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  }
  *, *::before, *::after { box-sizing: border-box; }

  /* Layout */
  .panel-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 16px;
  }

  /* Header */
  .menu-btn {
    display: none;
    background: none;
    border: none;
    color: var(--primary-text-color);
    cursor: pointer;
    padding: 8px;
    margin: -8px 4px -8px -8px;
    border-radius: 50%;
    flex-shrink: 0;
  }
  .menu-btn:hover { background: rgba(128,128,128,0.2); }
  .menu-btn svg { display: block; }
  @media (max-width: 870px) {
    .menu-btn { display: flex; align-items: center; justify-content: center; }
  }
  /* Also on a wide screen when Home Assistant hides its sidebar */
  :host([show-menu]) .menu-btn { display: flex; align-items: center; justify-content: center; }
  .panel-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 0 8px;
    margin-bottom: 8px;
    gap: 12px;
  }
  .panel-header h1 {
    font-size: 24px;
    font-weight: 500;
    margin: 0;
    letter-spacing: -0.5px;
  }
  .header-left {
    display: flex;
    align-items: center;
    flex: 0 0 auto;
  }
  .header-right {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
    justify-content: flex-end;
  }
  .info-bar {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: var(--ca-secondary-text);
    flex-wrap: wrap;
  }
  .info-widget {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 10px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    border: 1px solid color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    white-space: nowrap;
    line-height: 1.3;
    transition: background var(--ca-transition), border-color var(--ca-transition), color var(--ca-transition);
  }
  .info-widget:hover {
    background: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
  }
  .info-widget-value {
    color: var(--primary-text-color);
    font-weight: 500;
  }
  .info-widget.info-widget-highlight {
    background: color-mix(in srgb, var(--ca-warning) 18%, transparent);
    border-color: color-mix(in srgb, var(--ca-warning) 40%, transparent);
    color: var(--ca-warning);
  }
  .info-widget.info-widget-highlight .info-widget-value {
    color: var(--ca-warning);
    font-weight: 600;
  }
  .info-bar-icon {
    flex-shrink: 0;
  }
  .sun-icon-svg {
    color: var(--ca-sun);
    vertical-align: -2px;
  }
  .scenario-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: var(--ca-primary);
    color: #fff;
    padding: 4px 14px;
    border-radius: 16px;
    font-size: 13px;
    font-weight: 500;
  }
  .scenario-badge-icon {
    --mdc-icon-size: 16px;
    margin-right: 4px;
  }
  .version-info {
    font-size: 12px;
    color: var(--ca-secondary-text);
    opacity: 0.7;
    margin-left: 8px;
    text-decoration: none;
  }
  a.version-info:hover {
    opacity: 1;
    text-decoration: underline;
  }
  .update-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    background: #4CAF50;
    color: #fff;
    padding: 3px 10px;
    border-radius: 12px;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    text-decoration: none;
    margin-left: 8px;
  }
  .update-badge:hover { opacity: 0.85; }

  /* Tabs */
  .tab-bar {
    display: flex;
    gap: 2px;
    border-bottom: 2px solid var(--ca-border);
    margin-bottom: 20px;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scroll-snap-type: x proximity;
  }
  .tab-bar button {
    scroll-snap-align: start;
    flex: 0 0 auto;
    background: none;
    border: none;
    padding: 10px 20px;
    font-size: 14px;
    font-weight: 500;
    color: var(--ca-secondary-text);
    cursor: pointer;
    position: relative;
    transition: color var(--ca-transition);
    white-space: nowrap;
    font-family: inherit;
  }
  .tab-bar button:hover { color: var(--primary-text-color); }
  .tab-bar button.active {
    color: var(--ca-primary);
  }
  .tab-bar button.active::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    right: 0;
    height: 2px;
    background: var(--ca-primary);
    border-radius: 2px 2px 0 0;
  }

  /* Cards */
  .card {
    background: var(--ca-card-bg);
    border-radius: var(--ca-radius);
    box-shadow: var(--ca-shadow);
    border: 1px solid var(--ca-border);
    overflow: hidden;
    transition: box-shadow var(--ca-transition);
  }
  .card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.12); }
  .card-header {
    padding: 16px 20px;
    font-weight: 500;
    font-size: 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .card-body { padding: 0 20px 20px; }

  /* Card grid */
  .card-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }

  /* Table */
  .table-scroll {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
  .data-table {
    width: 100%;
    border-collapse: collapse;
  }
  .data-table td.last-change {
    font-size: 12px;
    color: var(--ca-secondary-text);
    white-space: nowrap;
  }
  /* Inline rule link inside cover table -- jumps to Rules tab and highlights the rule */
  .data-table .rule-link {
    color: var(--ca-action);
    text-decoration: none;
    border-bottom: 1px dashed color-mix(in srgb, var(--ca-action) 40%, transparent);
    cursor: pointer;
    transition: color var(--ca-transition), border-bottom-color var(--ca-transition);
  }
  .data-table .rule-link:hover,
  .data-table .rule-link:focus-visible {
    color: var(--ca-action);
    border-bottom-color: var(--ca-action);
    outline: none;
  }
  .data-table th.row-chevron-head {
    width: 24px;
    padding-left: 0;
    padding-right: 12px;
  }
  .data-table th, .data-table td {
    text-align: left;
    padding: 12px 16px;
    border-bottom: 1px solid var(--ca-border);
  }
  .data-table th {
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: var(--ca-secondary-text);
    background: var(--ca-card-bg);
    position: sticky;
    top: 0;
    z-index: 1;
    white-space: nowrap;
  }
  .data-table th.sortable {
    cursor: pointer;
    user-select: none;
    white-space: nowrap;
  }
  .data-table th.sortable:hover {
    color: var(--primary-text-color);
  }
  /* Keyboard focus for row/header activation (tabindex targets) */
  .data-table th.sortable:focus-visible,
  .data-table tr[data-action]:focus-visible {
    outline: 2px solid var(--ca-primary);
    outline-offset: -2px;
  }
  .data-table th .sort-arrow {
    display: inline-block;
    margin-left: 4px;
    font-size: 10px;
    opacity: 0;
    color: var(--ca-primary);
    transition: opacity var(--ca-transition);
  }
  .data-table th.sortable:hover .sort-arrow {
    opacity: 0.35;
    color: var(--ca-secondary-text);
  }
  .data-table th.sorted .sort-arrow {
    opacity: 1;
    color: var(--ca-primary);
  }
  .data-table tr {
    cursor: pointer;
    transition: background var(--ca-transition);
  }
  .data-table tbody tr:hover {
    background: color-mix(in srgb, var(--ca-primary) 10%, transparent);
  }
  .data-table tbody tr.selected {
    background: color-mix(in srgb, var(--ca-primary) 16%, transparent);
  }
  .data-table td.row-chevron {
    width: 24px;
    padding-left: 8px;
    padding-right: 12px;
    text-align: right;
    color: var(--ca-secondary-text);
    opacity: 0.35;
    transition: opacity var(--ca-transition), transform var(--ca-transition), color var(--ca-transition);
  }
  .data-table tbody tr:hover td.row-chevron {
    opacity: 1;
    transform: translateX(2px);
    color: var(--ca-primary);
  }
  .data-table td.row-chevron svg {
    display: block;
    margin-left: auto;
  }

  /* Status badge */
  .status-badge {
    display: inline-block;
    padding: 2px 10px;
    border-radius: 10px;
    font-size: 12px;
    font-weight: 500;
    text-transform: capitalize;
  }
  .status-auto {
    background: color-mix(in srgb, var(--ca-active) 14%, transparent);
    color: var(--ca-active);
  }
  .status-paused {
    background: color-mix(in srgb, var(--ca-warning) 16%, transparent);
    color: var(--ca-warning);
  }
  .status-manual {
    background: color-mix(in srgb, var(--ca-info) 14%, transparent);
    color: var(--ca-info);
  }
  .status-locked {
    background: color-mix(in srgb, var(--ca-danger) 14%, transparent);
    color: var(--ca-danger);
  }
  .status-venting {
    background: color-mix(in srgb, var(--ca-info) 12%, transparent);
    color: var(--ca-info);
  }
  .status-wind_protected {
    background: color-mix(in srgb, var(--ca-danger) 14%, transparent);
    color: var(--ca-danger);
  }

  /* Slide-out panel */
  .slide-overlay {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0,0,0,0.3);
    z-index: 100;
    opacity: 0;
    visibility: hidden;
    transition: opacity var(--ca-transition), visibility var(--ca-transition);
  }
  .slide-overlay.open { opacity: 1; visibility: visible; }
  .slide-panel {
    position: fixed;
    top: 0;
    right: 0;
    width: 420px;
    max-width: 100vw;
    height: 100%;
    background: var(--primary-background-color, #1c1c1c);
    z-index: 101;
    transform: translateX(100%);
    transition: transform var(--ca-transition);
    display: flex;
    flex-direction: column;
    box-shadow: -4px 0 24px rgba(0,0,0,0.15);
  }
  .slide-panel.open { transform: translateX(0); }
  .slide-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid var(--ca-border);
    flex-shrink: 0;
  }
  .slide-header h2 {
    margin: 0;
    font-size: 18px;
    font-weight: 500;
  }
  .slide-body {
    flex: 1;
    overflow-y: auto;
    padding: 20px;
  }

  /* Form elements */
  .form-group {
    margin-bottom: 16px;
  }
  .form-group label {
    display: block;
    font-size: 12px;
    font-weight: 500;
    color: var(--ca-secondary-text);
    margin-bottom: 4px;
    text-transform: uppercase;
    letter-spacing: 0.3px;
  }
  .form-group input[type="text"],
  .form-group input[type="number"],
  .form-group input[type="time"],
  .form-group select,
  .form-group textarea {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid var(--ca-border);
    border-radius: 8px;
    background: var(--primary-background-color, #fafafa);
    color: var(--primary-text-color);
    font-size: 14px;
    font-family: inherit;
    outline: none;
    transition: border-color var(--ca-transition);
  }
  .form-group input:focus,
  .form-group select:focus,
  .form-group textarea:focus {
    border-color: var(--ca-primary);
  }
  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    align-items: start;
  }

  /* Settings shell: sidebar + content */
  .settings-shell {
    display: flex;
    gap: 24px;
    align-items: flex-start;
  }
  .settings-nav {
    flex: 0 0 220px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    position: sticky;
    top: 16px;
    padding: 8px;
    background: var(--ca-card-bg);
    border: 1px solid var(--ca-border);
    border-radius: var(--ca-radius);
  }
  .settings-nav-btn {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    border: none;
    border-radius: 8px;
    background: transparent;
    color: var(--ca-secondary-text);
    font-size: 14px;
    font-family: inherit;
    font-weight: 500;
    cursor: pointer;
    text-align: left;
    transition: background var(--ca-transition), color var(--ca-transition);
  }
  .settings-nav-btn:hover {
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    color: var(--primary-text-color);
  }
  .settings-nav-btn.active {
    background: color-mix(in srgb, var(--ca-primary) 14%, transparent);
    color: var(--ca-primary);
  }
  .settings-nav-btn .settings-nav-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
  }
  .settings-nav-btn .settings-nav-icon svg {
    width: 18px;
    height: 18px;
  }
  .settings-nav-btn .settings-nav-label {
    flex: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .settings-content {
    flex: 1;
    min-width: 0;
  }

  /* Settings card stack */
  .settings-stack {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .settings-stack .card-header {
    font-size: 13px;
    font-weight: 600;
    color: var(--ca-secondary-text);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    padding: 12px 20px 8px;
    border-bottom: 1px solid var(--ca-border);
    margin-bottom: 4px;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 8px;
  }
  .settings-stack .card-header svg {
    flex-shrink: 0;
    opacity: 0.7;
  }
  /* Hint text below a field (legacy, still used in a few places) */
  .settings-hint {
    font-size: 12px;
    color: var(--ca-secondary-text);
    margin-top: 4px;
    line-height: 1.4;
  }
  /* Intro hint at top of a card section */
  .settings-hint-intro {
    font-size: 12px;
    color: var(--ca-secondary-text);
    margin-bottom: 12px;
    line-height: 1.4;
  }
  /* Field-level collapsible hint */
  .field-hint {
    margin-top: 4px;
  }
  .field-hint summary {
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 6px;
    border-radius: 6px;
    color: var(--ca-secondary-text);
    list-style: none;
    user-select: none;
    transition: background var(--ca-transition), color var(--ca-transition);
  }
  .field-hint summary::-webkit-details-marker { display: none; }
  .field-hint summary::marker { content: ""; }
  .field-hint summary:hover {
    background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    color: var(--ca-primary);
  }
  .field-hint[open] summary {
    color: var(--ca-primary);
  }
  .field-hint .hint-body {
    padding: 8px 10px;
    margin-top: 4px;
    background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
    border-left: 2px solid color-mix(in srgb, var(--ca-primary) 50%, transparent);
    border-radius: 4px;
    font-size: 12px;
    color: var(--ca-secondary-text);
    line-height: 1.5;
  }
  /* Sensor live value */
  .sensor-current-value {
    font-size: 12px;
    color: var(--ca-primary);
    margin-top: 3px;
  }
  /* House card: rotation input + compass side by side */
  .settings-house-layout {
    display: flex;
    gap: 24px;
    align-items: flex-start;
    flex-wrap: wrap;
  }
  .settings-house-input {
    flex: 1;
    min-width: 160px;
  }
  .settings-house-compass {
    flex: 0 0 auto;
  }
  /* Quick rotate buttons next to the rotation input */
  .rotation-quick {
    display: flex;
    gap: 6px;
    margin-top: 8px;
    flex-wrap: wrap;
  }
  .rotation-quick-btn {
    background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
    border: 1px solid color-mix(in srgb, var(--primary-text-color) 10%, transparent);
    color: var(--primary-text-color);
    padding: 6px 10px;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    cursor: pointer;
    font-family: inherit;
    transition: background var(--ca-transition), border-color var(--ca-transition), color var(--ca-transition);
  }
  .rotation-quick-btn:hover {
    background: color-mix(in srgb, var(--ca-action) 12%, transparent);
    border-color: color-mix(in srgb, var(--ca-action) 35%, transparent);
    color: var(--ca-action);
  }
  .rotation-quick-btn.rotation-quick-reset {
    color: var(--ca-secondary-text);
    text-transform: uppercase;
    font-size: 11px;
    letter-spacing: 0.6px;
  }
  /* House SVG: ensure the house group has a proper drag affordance */
  #compass-house { transition: filter var(--ca-transition); cursor: grab; touch-action: none; }
  #compass-house:hover rect { stroke-width: 2; }
  /* Save action bar below all config cards */
  .settings-save-bar {
    display: flex;
    justify-content: flex-end;
  }
  /* Backup button row */
  .settings-backup-actions {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
  }
  /* Inline checkbox label (icon + text on one row) */
  .checkbox-row {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
  }

  /* Position bar */
  .pos-bar {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-width: 90px;
  }
  .pos-bar-track {
    width: 60px;
    height: 6px;
    background: rgba(255,255,255,0.06);
    border-radius: 3px;
    overflow: hidden;
    flex-shrink: 0;
    outline: 1px solid rgba(255,255,255,0.15);
    position: relative;
  }
  .pos-bar-fill {
    display: block;
    height: 100%;
    border-radius: 3px;
    background: var(--ca-primary);
    transition: width 0.3s ease;
  }
  .pos-bar-label {
    font-size: 12px;
    min-width: 32px;
  }
  .pos-bar.pos-bar-diverges {
    min-width: 110px;
  }
  .pos-bar.pos-bar-diverges .pos-bar-track {
    width: 70px;
  }
  .pos-bar-range {
    position: absolute;
    top: 0;
    bottom: 0;
    background: repeating-linear-gradient(
      135deg,
      var(--ca-primary) 0,
      var(--ca-primary) 3px,
      transparent 3px,
      transparent 6px
    );
    opacity: 0.7;
    pointer-events: none;
    transition: left var(--ca-transition), width var(--ca-transition);
  }
  .pos-bar-diverges .pos-bar-label {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-size: 11px;
    min-width: 0;
  }
  .pos-bar-diverges .pos-bar-current-val {
    color: var(--primary-text-color);
    font-weight: 500;
  }
  .pos-bar-diverges .pos-bar-arrow,
  .pos-bar-diverges .pos-bar-target-val {
    color: var(--ca-primary);
    font-weight: 600;
  }
  .data-table .pos-cell {
    white-space: nowrap;
  }
  .pos-bar.pos-bar-compact {
    min-width: 0;
    gap: 6px;
    vertical-align: middle;
  }
  .pos-bar.pos-bar-compact .pos-bar-track {
    width: 44px;
    height: 4px;
  }
  .pos-bar.pos-bar-compact .pos-bar-label {
    font-size: 11px;
    min-width: 0;
    color: var(--ca-secondary-text);
  }
  .rule-meta .rule-target {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .resume-x {
    display: inline;
    font-size: 13px;
    padding: 2px 4px;
    margin-left: 2px;
    vertical-align: middle;
    color: var(--ca-secondary-text);
    background: none;
    border: none;
    cursor: pointer;
    line-height: 1;
  }
  .resume-x:hover {
    color: #e65100;
  }

  /* Inline live-update elements in covers table */
  .pause-remaining {
    font-size: 11px;
    color: var(--ca-secondary-text);
    margin-left: 4px;
  }
  .hysteresis-badge {
    font-size: 11px;
    margin-left: 4px;
    vertical-align: middle;
  }
  .live-icon {
    font-size: 12px;
    margin-left: 2px;
  }
  .live-icon-sun {
    font-size: 14px;
    margin-left: 4px;
    color: var(--ca-sun);
  }

  /* Toggle switch */
  .toggle-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 0;
  }
  .toggle-row span { font-size: 14px; }
  .toggle {
    position: relative;
    width: 44px;
    height: 24px;
    flex-shrink: 0;
  }
  .toggle input {
    opacity: 0;
    width: 0;
    height: 0;
    position: absolute;
  }
  .toggle-slider {
    position: absolute;
    cursor: pointer;
    top: 0; left: 0; right: 0; bottom: 0;
    background: var(--ca-border);
    border-radius: 12px;
    transition: background var(--ca-transition);
  }
  .toggle-slider::before {
    content: '';
    position: absolute;
    width: 18px;
    height: 18px;
    left: 3px;
    bottom: 3px;
    background: #fff;
    border-radius: 50%;
    transition: transform var(--ca-transition);
  }
  .toggle input:checked + .toggle-slider {
    background: var(--ca-primary);
  }
  .toggle input:checked + .toggle-slider::before {
    transform: translateX(20px);
  }

  /* Master switch in header */
  .master-switch {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: default;
  }
  .master-label {
    font-size: 13px;
    font-weight: 500;
    color: var(--ca-secondary-text);
    user-select: none;
  }
  .master-toggle {
    position: relative;
    width: 44px;
    height: 24px;
    flex-shrink: 0;
    cursor: pointer;
  }
  .master-toggle input {
    opacity: 0;
    width: 0;
    height: 0;
    position: absolute;
  }
  .master-toggle .toggle-slider {
    position: absolute;
    cursor: pointer;
    top: 0; left: 0; right: 0; bottom: 0;
    background: var(--ca-border);
    border-radius: 12px;
    transition: background var(--ca-transition);
  }
  .master-toggle .toggle-slider::before {
    content: '';
    position: absolute;
    width: 18px;
    height: 18px;
    left: 3px;
    bottom: 3px;
    background: #fff;
    border-radius: 50%;
    transition: transform var(--ca-transition);
  }
  .master-toggle input:checked + .toggle-slider {
    background: var(--ca-primary);
  }
  .master-toggle input:checked + .toggle-slider::before {
    transform: translateX(20px);
  }

  /* Section */
  .section {
    margin-bottom: 8px;
    border-top: 1px solid var(--ca-border);
  }
  .section:first-child {
    border-top: none;
  }
  .section-header {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px 0 10px;
    cursor: pointer;
    user-select: none;
    font-size: 14px;
    font-weight: 600;
    color: var(--primary-text-color);
    letter-spacing: 0.2px;
  }
  .section-header:hover {
    color: var(--ca-primary);
  }
  .section-header .section-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: 8px;
    background: color-mix(in srgb, var(--ca-primary) 12%, transparent);
    color: var(--ca-primary);
    flex-shrink: 0;
  }
  .section-header .section-title {
    flex: 1;
  }
  .section-header .arrow {
    font-size: 10px;
    color: var(--ca-secondary-text);
    transition: transform var(--ca-transition);
    display: inline-block;
  }
  .section-header .arrow.expanded { transform: rotate(90deg); }
  .section-body {
    overflow: hidden;
    max-height: 0;
    transition: max-height 0.35s ease;
  }
  .section-body.expanded { max-height: 800px; }

  /* Buttons */
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 16px;
    border: none;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all var(--ca-transition);
    font-family: inherit;
  }
  .btn-primary {
    background: var(--ca-primary);
    color: #fff;
  }
  .btn-primary:hover { filter: brightness(1.1); }
  .btn-secondary {
    background: transparent;
    color: var(--ca-primary);
    border: 1px solid var(--ca-primary);
  }
  .btn-secondary:hover { background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08); }
  .btn-danger {
    background: transparent;
    color: var(--ca-error);
    border: 1px solid var(--ca-error);
  }
  .btn-danger:hover { background: rgba(219, 68, 55, 0.08); }
  .btn-warning { background: var(--ca-warning); color: #fff; }
  .btn-warning:hover { filter: brightness(1.1); }
  .btn-success { background: var(--ca-active); color: #fff; }
  .btn-success:hover { filter: brightness(1.1); }
  .btn-outline-success { background: transparent; color: var(--ca-active); border: 1px solid var(--ca-active); }
  .btn-outline-success:hover { background: color-mix(in srgb, var(--ca-active) 10%, transparent); }
  .btn-outline-warning { background: transparent; color: var(--ca-warning); border: 1px solid var(--ca-warning); }
  .btn-outline-warning:hover { background: color-mix(in srgb, var(--ca-warning) 10%, transparent); }
  .confirm-mode-with { color: var(--ca-active); font-weight: 600; }
  .confirm-mode-without { color: var(--ca-warning); font-weight: 600; }
  .btn-icon {
    background: none;
    border: none;
    padding: 6px;
    cursor: pointer;
    color: var(--ca-secondary-text);
    font-size: 18px;
    border-radius: 50%;
    transition: all var(--ca-transition);
    line-height: 1;
    font-family: inherit;
  }
  .btn-icon:hover {
    background: rgba(0,0,0,0.06);
    color: var(--primary-text-color);
  }
  /* SVG icon buttons: drop the inline baseline gap */
  .btn-icon svg { display: block; }
  .btn-sm { padding: 4px 10px; font-size: 12px; }
  .btn-sm.active { background: var(--ca-primary); color: #fff; }

  /* Chips */
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 10px;
    border-radius: 12px;
    font-size: 12px;
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.1);
    color: var(--ca-primary);
    font-weight: 500;
  }
  .chip-group { display: flex; flex-wrap: wrap; gap: 6px; }

  /* Drag & drop */
  .drag-handle {
    cursor: grab;
    color: var(--ca-secondary-text);
    font-size: 16px;
    padding: 4px;
    user-select: none;
    line-height: 1;
  }
  .drag-handle:active { cursor: grabbing; }
  .rule-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    border: 1px solid var(--ca-border);
    border-left: 3px solid transparent;
    border-radius: var(--ca-radius);
    margin-bottom: 8px;
    background: var(--ca-card-bg);
    transition: all var(--ca-transition);
  }
  .rule-row.rule-active {
    border-left-color: var(--ca-active);
    background: color-mix(in srgb, var(--ca-active) 6%, var(--ca-card-bg));
  }
  .rule-row:hover { box-shadow: var(--ca-shadow); }
  /* Pulsing highlight when a rule is opened from the cover table */
  .rule-row.rule-highlight {
    animation: ca-rule-pulse 1.6s ease-out;
  }
  @keyframes ca-rule-pulse {
    0%   { box-shadow: 0 0 0 0 color-mix(in srgb, var(--ca-action) 60%, transparent); }
    40%  { box-shadow: 0 0 0 6px color-mix(in srgb, var(--ca-action) 30%, transparent); }
    100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--ca-action) 0%, transparent); }
  }
  .rule-row.drag-over {
    border-color: var(--ca-primary);
    box-shadow: 0 0 0 2px rgba(var(--rgb-primary-color, 3, 169, 244), 0.3);
  }
  .rule-row.dragging { opacity: 0.4; }
  .rule-info { flex: 1; min-width: 0; }
  /* Grey backgrounds from Settings > General. All are dark, so text and lines
     are set along with them, also over a light theme */
  :host([data-shade]) {
    background: var(--primary-background-color); min-height: 100vh; color-scheme: dark;
    --primary-text-color: #e8e8e8; --secondary-text-color: #b3b3b3; --divider-color: rgba(255,255,255,0.14);
  }
  :host([data-shade="1"]) { --primary-background-color: #0f0f0f; --card-background-color: #1a1a1a; --ha-card-background: #1a1a1a; --secondary-background-color: #242424; }
  .shade-1 { background: #0f0f0f; }
  :host([data-shade="2"]) { --primary-background-color: #1c1c1c; --card-background-color: #272727; --ha-card-background: #272727; --secondary-background-color: #313131; }
  .shade-2 { background: #1c1c1c; }
  :host([data-shade="3"]) { --primary-background-color: #282828; --card-background-color: #333333; --ha-card-background: #333333; --secondary-background-color: #3d3d3d; }
  .shade-3 { background: #282828; }
  :host([data-shade="4"]) { --primary-background-color: #353535; --card-background-color: #404040; --ha-card-background: #404040; --secondary-background-color: #4a4a4a; }
  .shade-4 { background: #353535; }
  .shade-row { display: flex; flex-wrap: wrap; gap: 8px; }
  .shade-btn { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px; border: 2px solid transparent; border-radius: 10px; background: transparent; color: var(--ca-secondary-text); font-family: inherit; font-size: 12px; cursor: pointer; }
  .shade-btn.selected { border-color: var(--ca-primary); color: var(--primary-text-color, #212121); }
  .shade-swatch { display: block; width: 52px; height: 34px; border-radius: 6px; border: 1px solid rgba(127,127,127,0.6); }
  .shade-0 { background: linear-gradient(135deg, #fafafa 50%, #111 50%); }
  .accent-row { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
  .accent-row input[type="color"] { width: 56px; height: 36px; padding: 2px; border: 1px solid var(--ca-border); border-radius: 8px; background: transparent; cursor: pointer; }
  .accent-value { font-size: 13px; color: var(--ca-secondary-text); }
  .rule-switch { display: flex; flex-direction: column; align-items: center; gap: 8px; }
  .rule-shortcut { display: flex; flex-direction: column; align-items: center; gap: 8px; width: 150px; flex-shrink: 0; }
  .rule-shortcut-select { max-width: 100%; padding: 4px 6px; border: 1px solid var(--ca-border); border-radius: 8px; background: transparent; color: var(--primary-text-color); font-family: inherit; font-size: 12px; cursor: pointer; }
  .rule-shortcut-select option { background: var(--ca-card-bg); color: var(--primary-text-color); }
  .rule-shortcut-select[data-mode="with_conditions"] { border-color: var(--ca-active); color: var(--ca-active); }
  .rule-shortcut-select[data-mode="without_conditions"] { border-color: var(--ca-warning); color: var(--ca-warning); }
  .rule-shortcut-label { min-height: 28px; font-size: 11px; line-height: 14px; text-align: center; color: var(--ca-secondary-text); }
  .rule-actions { display: flex; flex-direction: column; align-items: center; gap: 4px; }
  /* Phones: the controls get their own line under the rule */
  @media (max-width: 600px) {
    .rule-row { flex-wrap: wrap; }
    .rule-info { flex-basis: calc(100% - 48px); }
    .rule-switch { margin-left: auto; }
  }
  .run-shortcuts { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 8px; padding-left: 12px; border-left: 1px solid var(--ca-border); }
  .run-chip {
    display: inline-flex; align-items: center; gap: 6px; padding: 5px 14px 5px 10px; cursor: pointer;
    border: 1px solid var(--ca-active); border-radius: 16px; font-family: inherit; font-size: 13px; font-weight: 600;
    background: color-mix(in srgb, var(--ca-active) 8%, transparent); color: var(--ca-active);
  }
  .run-chip:hover { background: color-mix(in srgb, var(--ca-active) 18%, transparent); }
  .rule-play {
    display: inline-flex; align-items: center; justify-content: center;
    width: 36px; height: 28px; padding: 0; cursor: pointer;
    border: 1px solid var(--ca-border); border-radius: 14px;
    background: transparent; color: var(--ca-warning);
  }
  .rule-play:hover { background: color-mix(in srgb, var(--ca-warning) 14%, transparent); }
  .rule-next { margin-top: 4px; font-size: 13px; color: var(--ca-secondary-text); }
  .rule-next:empty { display: none; }
  .rule-next strong { color: var(--primary-text-color, #212121); font-weight: 500; }
  .rule-next-active { color: var(--ca-active); font-weight: 600; }
  .rule-name { font-weight: 500; font-size: 15px; display: flex; align-items: center; gap: 6px; }
  .rule-active-dot {
    width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0;
    background: var(--ca-divider, #e0e0e0);
    transition: background 0.2s, box-shadow 0.2s;
  }
  .rule-active-dot.active { background: var(--ca-active); box-shadow: 0 0 6px color-mix(in srgb, var(--ca-active) 50%, transparent); }
  .rule-meta {
    font-size: 12px;
    color: var(--ca-secondary-text);
    margin-top: 2px;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }
  .priority-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 28px;
    padding: 2px 6px;
    border-radius: 6px;
    font-size: 11px;
    font-weight: 600;
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.12);
    color: var(--ca-primary);
  }

  /* Inline editor for rules */
  .rule-editor {
    overflow: hidden;
    max-height: 0;
    transition: max-height 0.4s ease, padding 0.3s ease;
    padding: 0 16px;
  }
  /* Cover mosaic */
  .cover-toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0 0 14px; font-size: 13px; color: var(--ca-secondary-text); }
  .cover-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
  @media (max-width: 1100px) { .cover-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
  @media (max-width: 800px) { .cover-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 520px) { .cover-grid { grid-template-columns: minmax(0, 1fr); } }
  .cover-card { display: flex; flex-direction: column; gap: 8px; padding: 12px; background: var(--ca-card-bg); border: 1px solid var(--ca-border); border-radius: var(--ca-radius); box-shadow: var(--ca-shadow); }
  .cc-head { display: flex; align-items: center; gap: 6px; min-width: 0; }
  .cc-head .cc-name { flex: 1; }
  .cc-grip { cursor: grab; touch-action: none; color: var(--ca-secondary-text); letter-spacing: -3px; padding: 4px 9px 4px 4px; margin: -4px 0 -4px -4px; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
  .cc-auto { transform: scale(0.8); transform-origin: right center; margin-left: -6px; }
  .cover-card.drag-over { outline: 2px dashed var(--ca-primary); outline-offset: 2px; }
  .cover-toolbar .cover-add-btn { margin-left: auto; }
  .cover-sort { display: inline-flex; align-items: center; gap: 8px; }
  .cover-sort select { padding: 5px 10px; border: 1px solid var(--ca-border); border-radius: 16px; background: var(--ca-card-bg); color: var(--primary-text-color, #212121); font-family: inherit; font-size: 13px; cursor: pointer; }
  .cover-sort select:focus-visible { outline: 2px solid var(--ca-primary); outline-offset: 1px; }
  .cc-name { min-width: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; font-size: 15px; font-weight: 600; text-align: left; cursor: pointer; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .cc-body { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 10px; }
  .cc-side { display: flex; flex-direction: column; justify-content: space-between; gap: 4px; min-width: 0; font-size: 12px; }
  .cc-status { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; }
  .cc-status .resume-x { padding-block: 0; }
  .cc-status .pause-remaining { order: 1; flex-basis: 100%; }
  .cc-facade { color: var(--ca-secondary-text); overflow-wrap: anywhere; }
  .cc-pos { font-size: 22px; font-weight: 600; line-height: 1.2; }
  .cc-target { display: inline-block; font-size: 13px; font-weight: 400; color: var(--ca-secondary-text); }
  .cc-temp { font-size: 13px; font-weight: 600; }
  .cc-scene { position: relative; display: block; width: 100%; min-height: 140px; padding: 0; border: 0; border-radius: 10px; overflow: hidden; cursor: pointer; }
  .cc-scene { --cc-frame: #424242; --cc-slat: #757575; --cc-slat-shade: #616161; --cc-slat-gap: #2b2b2b; }
  .cc-scene.night { --cc-frame: #9e9e9e; --cc-slat: #a6a6a6; --cc-slat-shade: #8c8c8c; --cc-slat-gap: #555; }
  .cc-scene.day { background: linear-gradient(#6fb8f0, #cfeaff); }
  .cc-scene.day.cloudy { background: linear-gradient(#8fa3b5, #d3dde6); }
  .cc-scene.night { background: linear-gradient(#0b1433, #2a3a68); }
  .cc-scene > span, .cc-window > span { position: absolute; display: block; }
  .cc-window { left: 14%; right: 28%; top: 22px; bottom: 10px; border: 4px solid var(--cc-frame); border-radius: 4px; overflow: hidden; box-shadow: 0 0 0 1px rgba(255,255,255,0.55); }
  .cc-glass { inset: 0; background: linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.35) 45%, transparent 56%), linear-gradient(90deg, transparent calc(50% - 2px), var(--cc-frame) calc(50% - 2px), var(--cc-frame) calc(50% + 2px), transparent calc(50% + 2px)); background-color: rgba(255,255,255,0.18); }
  .cc-scene.night .cc-glass { background-color: rgba(25,80,130,0.22); }
  .cc-scene.facade-sun:not(.cloudy) .cc-glass { background-color: rgba(255,215,75,0.62); }
  .cc-box { left: calc(14% - 4px); right: calc(28% - 4px); top: 12px; height: 13px; border-radius: 4px; background: var(--cc-frame); box-shadow: 0 0 0 1px rgba(255,255,255,0.55); }
  .cc-shutter { left: 0; right: 0; top: 0; background: repeating-linear-gradient(var(--cc-slat) 0 7px, var(--cc-slat-shade) 7px 9px, var(--cc-slat-gap) 9px 10px); border-bottom: 5px solid var(--cc-slat-gap); transition: height 1.2s ease; }
  .cc-scene.moving .cc-shutter { animation: cc-slats 0.6s linear infinite; }
  .cc-scene.moving .cc-box { animation: cc-blink 0.8s ease-in-out infinite alternate; }
  .cc-sun, .cc-moon, .cc-stars { opacity: 0; transition: opacity 1s; }
  .cc-sun { top: 8px; left: calc(86% - 9px); width: 22px; height: 22px; border-radius: 50%; background: #ffc928; animation: cc-glow 3s ease-in-out infinite; }
  .cc-scene.facade-sun .cc-sun { opacity: 1; }
  .cc-moon { top: 12px; left: calc(86% - 4px); width: 18px; height: 18px; border-radius: 50%; box-shadow: -7px 5px 0 0 #f1f3d8; transform: translate(4px, -4px); }
  .cc-scene.night .cc-moon { opacity: 1; }
  .cc-stars { inset: 0; background-image: radial-gradient(1.5px 1.5px at 8% 30%, #fff 99%, transparent), radial-gradient(1px 1px at 15% 68%, #fff 99%, transparent), radial-gradient(1.5px 1.5px at 88% 55%, #fff 99%, transparent), radial-gradient(1px 1px at 93% 82%, #fff 99%, transparent), radial-gradient(1px 1px at 6% 88%, #fff 99%, transparent); }
  .cc-scene.night .cc-stars { opacity: 1; animation: cc-blink 2.5s ease-in-out infinite alternate; }
  .cc-scene.weather .cc-sun, .cc-scene.weather .cc-moon, .cc-scene.weather:not(.w-peek) .cc-stars { display: none; }
  .cc-weather { top: 10px; left: calc(86% - 16px); width: 32px; height: 36px; pointer-events: none; filter: drop-shadow(0 0 1px rgba(10,25,45,0.9)); }
  .cc-weather svg { display: block; }
  .cc-weather g { display: none; }
  .cc-scene.w-cloud .w-sym-cloud, .cc-scene.w-rain .w-sym-rain, .cc-scene.w-snow .w-sym-snow, .cc-scene.w-fog .w-sym-fog, .cc-scene.w-storm .w-sym-storm, .cc-scene.w-peek .w-sym-peek { display: inline; }
  .cc-scene.w-peek .w-sym-cloud { transform: translate(3px, 6px); }
  .cc-scene.day .w-peek-moon, .cc-scene.night .w-peek-sun { display: none; }
  /* Drawn here: a native slider turns its empty track white for some accent colours */
  .cc-slider-box { user-select: none; -webkit-user-select: none; }
  .cc-slider { display: block; -webkit-appearance: none; appearance: none; width: 100%; height: 20px; margin: 0; background: transparent; cursor: pointer; --cc-track: rgba(127,127,127,0.35); --cc-fill: color-mix(in srgb, var(--ca-primary) 70%, var(--ca-card-bg)); }
  .cc-slider::-webkit-slider-runnable-track { height: 8px; border-radius: 4px; background: linear-gradient(90deg, var(--cc-fill) var(--fill, 0%), var(--cc-track) var(--fill, 0%)); }
  .cc-slider::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; margin-top: -5px; border: 0; border-radius: 50%; background: var(--ca-primary); }
  .cc-slider::-moz-range-track { height: 8px; border-radius: 4px; background: var(--cc-track); }
  .cc-slider::-moz-range-progress { height: 8px; border-radius: 4px; background: var(--cc-fill); }
  .cc-slider::-moz-range-thumb { width: 18px; height: 18px; border: 0; border-radius: 50%; background: var(--ca-primary); }
  /* Drag only: the track lets pointers through, the knob alone takes them */
  .drag-only .cc-slider { pointer-events: none; }
  .drag-only .cc-slider::-webkit-slider-thumb { pointer-events: auto; cursor: pointer; }
  .drag-only .cc-slider::-moz-range-thumb { pointer-events: auto; cursor: pointer; }
  .drag-only .cc-slider:disabled::-webkit-slider-thumb { pointer-events: none; }
  .drag-only .cc-slider:disabled::-moz-range-thumb { pointer-events: none; }
  .cc-slider:focus-visible { outline: 2px solid var(--ca-primary); outline-offset: 2px; border-radius: 4px; }
  .cc-slider:disabled { opacity: 0.4; cursor: default; }
  .cc-rules { display: flex; flex-direction: column; gap: 4px; padding-top: 8px; border-top: 1px solid var(--ca-border); font-size: 12px; }
  .cc-rule-row { display: flex; gap: 8px; }
  .cc-rule-label { flex: 0 0 52px; color: var(--ca-secondary-text); }
  .cc-rule-value { min-width: 0; overflow-wrap: anywhere; }
  .cc-rules .rule-link { color: var(--ca-action); cursor: pointer; }
  .cc-when { color: var(--ca-secondary-text); }
  .cc-note { color: var(--ca-secondary-text); font-style: italic; }
  @keyframes cc-glow { 0%, 100% { box-shadow: 0 0 6px 3px rgba(255,201,40,0.55); } 50% { box-shadow: 0 0 14px 8px rgba(255,201,40,0.35); } }
  @keyframes cc-blink { from { opacity: 1; } to { opacity: 0.45; } }
  @keyframes cc-slats { from { background-position-y: 0; } to { background-position-y: 10px; } }
  @media (prefers-reduced-motion: reduce) { .cc-scene *, .cc-scene { animation: none !important; transition: none !important; } }
  .cover-pos-row { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
  .cover-pos-row[hidden] { display: none; }
  .cover-pos-name { flex: 1; min-width: 0; font-size: 14px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .form-group .cover-pos-row input[type="number"] { width: 90px; flex: none; }
  /* The open rule is one closed, slightly raised box */
  .rule-block.expanded { margin: 8px 0 24px; border: 2px solid var(--ca-primary); border-radius: var(--ca-radius); background: color-mix(in srgb, var(--primary-text-color, #212121) 7%, var(--primary-background-color, #fafafa)); }
  .rule-block.expanded .rule-row { margin: 0; border-width: 0 0 0 3px; border-radius: var(--ca-radius) var(--ca-radius) 0 0; }
  .rule-editor.expanded {
    max-height: 10000px;
    padding: 16px;
    border-top: 1px solid var(--ca-border);
  }

  /* Condition card */
  .condition-card {
    background: var(--primary-background-color, #fafafa);
    border: 1px solid var(--ca-border);
    border-radius: 8px;
    padding: 12px;
    margin-bottom: 8px;
    position: relative;
  }
  .condition-card .cond-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8px;
  }
  .condition-card .cond-type {
    font-weight: 500;
    font-size: 13px;
    color: var(--ca-primary);
  }
  .condition-card .cond-params {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .condition-card .cond-params .form-group { margin-bottom: 0; }
  .cond-head-left { display: flex; align-items: center; gap: 8px; min-width: 0; flex-wrap: wrap; }
  .cond-preview {
    display: inline-flex; align-items: center; gap: 5px;
    font-size: 12px; color: var(--ca-secondary-text); white-space: nowrap;
  }
  .cond-preview-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: var(--ca-border); flex-shrink: 0;
  }
  .cond-preview-on { color: var(--ca-text); }
  .cond-preview-on .cond-preview-dot { background: var(--ca-active, var(--ca-success-strong)); }
  .cond-preview-context { font-style: italic; opacity: 0.65; }
  .day-select { display: flex; gap: 4px; flex-wrap: wrap; }
  .day-btn {
    padding: 4px 8px; border: 1px solid var(--ca-border); border-radius: 4px;
    background: var(--ca-card-bg); color: var(--ca-text); cursor: pointer;
    font-size: 13px; min-width: 36px; text-align: center;
    transition: background 0.15s, border-color 0.15s;
  }
  .day-btn:hover { border-color: var(--ca-primary); }
  .day-btn.selected { background: var(--ca-primary); color: #fff; border-color: var(--ca-primary); }

  /* Scenario card */
  .scenario-card {
    background: var(--ca-card-bg);
    border: 2px solid var(--ca-border);
    border-radius: var(--ca-radius);
    padding: 20px;
    transition: all var(--ca-transition);
  }
  .scenario-card.active-scenario {
    border-color: var(--ca-active);
    background: color-mix(in srgb, var(--ca-active) 6%, var(--ca-card-bg));
    box-shadow:
      0 0 0 2px color-mix(in srgb, var(--ca-active) 35%, transparent),
      0 4px 16px color-mix(in srgb, var(--ca-active) 18%, transparent);
  }
  .scenario-card.active-scenario .sc-name {
    color: var(--ca-active);
  }
  .scenario-card .sc-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }
  .scenario-card .sc-name {
    font-weight: 500;
    font-size: 18px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .scenario-card .sc-rules { margin-top: 12px; }
  .scenario-card .sc-footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 12px;
  }
  .scenario-card .sc-footer[hidden] { display: none; }
  .sc-footer-text { margin-right: auto; font-size: 13px; color: var(--secondary-text-color); }
  .scenario-card .sc-rule-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 6px 0;
    border-bottom: 1px solid var(--ca-border);
    font-size: 14px;
  }
  .scenario-card .sc-rule-row:last-child { border-bottom: none; }

  /* Toast */
  .toast {
    position: fixed;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%) translateY(80px);
    background: var(--ca-success);
    color: #fff;
    padding: 10px 24px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    z-index: 200;
    opacity: 0;
    transition: all 0.3s ease;
    pointer-events: none;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    overflow: hidden;
  }
  .toast.show {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
  .toast-progress {
    position: absolute;
    left: 0;
    bottom: 0;
    height: 3px;
    width: 100%;
    background: rgba(255,255,255,0.55);
    transform: scaleX(0);
    transform-origin: left;
  }
  /* duration must match the timeout in _showToast() */
  .toast.show .toast-progress {
    animation: ca-toast-countdown 2s linear forwards;
  }
  @keyframes ca-toast-countdown {
    from { transform: scaleX(1); }
    to { transform: scaleX(0); }
  }

  /* Loading / Error */
  .state-msg {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 80px 20px;
    text-align: center;
    color: var(--ca-secondary-text);
  }
  .spinner {
    width: 36px;
    height: 36px;
    border: 3px solid var(--ca-border);
    border-top-color: var(--ca-primary);
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
    margin-bottom: 16px;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* Add card */
  .add-card {
    border: 2px dashed var(--ca-border);
    border-radius: var(--ca-radius);
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 120px;
    cursor: pointer;
    transition: all var(--ca-transition);
    color: var(--ca-secondary-text);
    font-size: 15px;
    font-weight: 500;
    gap: 8px;
    background: transparent;
    width: 100%;
    font-family: inherit;
  }
  .add-card:hover {
    border-color: var(--ca-primary);
    color: var(--ca-primary);
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.04);
  }

  /* Inline form */
  .inline-form {
    background: var(--ca-card-bg);
    border: 2px solid var(--ca-primary);
    border-radius: var(--ca-radius);
    padding: 20px;
  }
  .inline-form .form-actions {
    display: flex;
    gap: 8px;
    margin-top: 16px;
    justify-content: flex-end;
  }

  /* Confirm dialog */
  .confirm-overlay {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0,0,0,0.6);
    z-index: 300;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .confirm-dialog {
    background: var(--primary-background-color, #1c1c1c);
    border-radius: var(--ca-radius);
    padding: 24px;
    min-width: 300px;
    max-width: 90vw;
    box-shadow: 0 8px 32px rgba(0,0,0,0.3);
  }
  .confirm-dialog p {
    margin: 0 0 20px;
    font-size: 16px;
  }
  .confirm-dialog .actions {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
  }

  /* Multi-select */
  .multi-select {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 4px;
  }
  .multi-select .ms-item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 12px;
    border: 1px solid var(--ca-border);
    border-radius: 16px;
    font-size: 13px;
    cursor: pointer;
    transition: all var(--ca-transition);
    background: transparent;
    color: var(--primary-text-color);
    font-family: inherit;
  }
  .multi-select .ms-item.selected {
    background: var(--ca-primary);
    color: #fff;
    border-color: var(--ca-primary);
  }
  .multi-select .ms-item:hover { border-color: var(--ca-primary); }

  /* Empty state */
  .empty-state {
    text-align: center;
    padding: 40px 20px;
    color: var(--ca-secondary-text);
    font-size: 14px;
  }

  /* Utilities */
  .nowrap { white-space: nowrap; }
  .mt-6 { margin-top: 6px; }
  .mt-8 { margin-top: 8px; }
  .mt-16 { margin-top: 16px; }
  .mb-12 { margin-bottom: 12px; }
  .mb-16 { margin-bottom: 16px; }

  /* State/error message icon */
  .state-msg-icon {
    font-size: 32px;
    margin-bottom: 12px;
  }

  /* Add-cover form */
  .add-cover-select {
    width: 100%;
    min-height: 80px;
    padding: 8px;
    border: 1px solid var(--divider-color);
    border-radius: 6px;
    background: var(--ha-card-background, var(--card-background-color));
    color: var(--primary-text-color);
  }

  /* Slide-out save bar and confirmation */
  .slide-footer { flex-shrink: 0; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding: 12px 20px; border-top: 1px solid var(--ca-border); }
  .slide-footer.dirty { border-top: 3px solid var(--ca-warning); }
  .slide-footer-text { font-size: 13px; color: var(--ca-secondary-text); }
  .slide-footer.dirty .slide-footer-text { color: var(--primary-text-color, #212121); font-weight: 600; }
  .slide-footer-actions { display: flex; gap: 8px; margin-left: auto; }
  .slide-footer .btn:disabled { opacity: 0.4; cursor: default; }
  .slide-remove-note { margin: 8px 0 0; font-size: 13px; color: var(--ca-error); }
  .confirm-table-wrap { margin: -8px 0 16px; max-height: 40vh; overflow-y: auto; border: 1px solid var(--ca-border); border-radius: 8px; }
  .confirm-table { width: 100%; border-collapse: collapse; font-size: 14px; }
  .confirm-table th { padding: 6px 12px; text-align: left; font-size: 12px; font-weight: 600; color: var(--ca-secondary-text); text-transform: uppercase; letter-spacing: 0.4px; }
  .confirm-table td { padding: 6px 12px; border-top: 1px solid var(--ca-border); }
  .confirm-table th:last-child, .confirm-table td:last-child { text-align: right; white-space: nowrap; }
  .confirm-table td:last-child { font-weight: 600; }
  .confirm-table tr.muted td { color: var(--ca-secondary-text); font-weight: 400; font-style: italic; }
  .confirm-lines { margin: -8px 0 20px; padding-left: 18px; max-width: 420px; max-height: 40vh; overflow-y: auto; font-size: 14px; }

  /* Slide-out delete block */
  .slide-delete-wrap {
    padding: 16px 0;
    border-top: 1px solid var(--ca-border);
    margin-top: 16px;
  }

  /* Facade card */
  .facade-dir-label {
    font-size: 12px;
    color: var(--ca-secondary-text);
  }
  .facade-mode {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 20px;
  }
  .facade-mode-opt {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    font-size: 14px;
  }
  .facade-mode-note {
    margin-top: 6px;
    font-size: 12px;
    line-height: 1.4;
    color: var(--ca-secondary-text);
  }
  .facade-fields[data-facade-mode="side"] .facade-custom-only,
  .facade-fields[data-facade-mode="custom"] .facade-side-only { display: none; }
  .house-sides { margin-top: 20px; overflow-x: auto; }
  .house-sides-title {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 8px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    color: var(--ca-secondary-text);
  }
  .house-sides-grid {
    display: grid;
    grid-template-columns: minmax(80px, auto) minmax(110px, 2fr) minmax(70px, 1fr) minmax(70px, auto) minmax(70px, auto);
    gap: 8px 12px;
    align-items: center;
  }
  .house-side-row { display: contents; }
  .house-sides input {
    width: 100%;
    box-sizing: border-box;
    padding: 10px 12px;
    border: 1px solid var(--ca-border);
    border-radius: 8px;
    background: var(--primary-background-color, #fafafa);
    color: var(--primary-text-color);
    font-size: 14px;
    font-family: inherit;
    outline: none;
    transition: border-color var(--ca-transition);
  }
  .house-sides input:focus { border-color: var(--ca-primary); }
  .house-sides-head {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.4px;
    color: var(--ca-secondary-text);
  }
  .house-side-role { font-size: 13px; color: var(--ca-secondary-text); }
  .house-side-num { font-size: 13px; font-variant-numeric: tabular-nums; }
  .facade-preview {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px 16px;
    margin: 4px 0 12px;
  }
  .facade-mini-compass { display: block; }
  .facade-summary {
    flex: 1 1 200px;
    font-size: 13px;
    line-height: 1.5;
    color: var(--ca-secondary-text);
  }
  .facade-advanced { margin-bottom: 12px; }
  .facade-advanced summary {
    cursor: pointer;
    font-size: 13px;
    color: var(--ca-secondary-text);
    margin-bottom: 8px;
  }
  .facade-meta-row {
    display: flex;
    gap: 16px;
    margin-bottom: 12px;
    font-size: 13px;
    color: var(--ca-secondary-text);
  }
  .facade-covers-intro {
    font-size: 13px;
    color: var(--ca-secondary-text);
    margin-bottom: 8px;
  }
  .facade-covers-list-wrap {
    margin-bottom: 12px;
  }
  .facade-covers-label {
    font-size: 12px;
    color: var(--ca-secondary-text);
    margin-bottom: 4px;
  }
  .facade-no-covers {
    font-size: 12px;
    color: var(--ca-secondary-text);
  }
  .facade-actions {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
  }

  /* Rules */
  .rule-reorder-hint {
    margin-bottom: 12px;
    font-size: 12px;
    color: var(--ca-secondary-text);
  }
  .rule-conditions-label {
    font-size: 13px;
    font-weight: 600;
    color: var(--ca-secondary-text);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin: 16px 0 8px;
  }
  .rule-conditions-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin: 20px 0 4px; }
  .rule-conditions-head .rule-conditions-label { margin: 0; }
  .op-switch { display: inline-flex; border: 1px solid var(--ca-primary); border-radius: 16px; overflow: hidden; }
  .op-btn { padding: 5px 18px; border: 0; background: transparent; color: var(--ca-primary); font-family: inherit; font-size: 13px; font-weight: 600; cursor: pointer; }
  .op-btn.selected { background: var(--ca-primary); color: #fff; }
  .cond-window { margin-top: 8px; font-size: 12px; color: var(--ca-secondary-text); }
  .rule-no-conditions {
    font-size: 13px;
    color: var(--ca-secondary-text);
    margin-bottom: 8px;
  }
  .rule-condition-add {
    margin-top: 8px;
  }
  .rule-condition-type-select {
    padding: 8px;
    border: 1px solid var(--ca-border);
    border-radius: 8px;
    background: var(--primary-background-color, #fafafa);
    color: var(--primary-text-color);
    font-size: 13px;
    font-family: inherit;
  }
  .rule-editor-actions {
    display: flex;
    justify-content: flex-end;
    margin-top: 16px;
  }

  /* Scenario card extras */
  .scenario-card-icon {
    --mdc-icon-size: 20px;
    margin-right: 6px;
  }
  .sc-actions {
    display: flex;
    gap: 6px;
  }
  .scenario-no-rules {
    font-size: 13px;
    color: var(--ca-secondary-text);
  }
  .sc-rule-disabled {
    text-decoration: line-through;
    opacity: 0.5;
  }

  /* Scenario icon picker */
  .icon-picker-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(44px, 1fr));
    gap: 6px;
    padding: 8px;
    border: 1px solid var(--ca-border);
    border-radius: 8px;
    background: var(--primary-background-color, #fafafa);
    max-height: 220px;
    overflow-y: auto;
  }
  .icon-picker-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    aspect-ratio: 1 / 1;
    padding: 0;
    border: 1px solid transparent;
    border-radius: 6px;
    background: transparent;
    color: var(--primary-text-color);
    cursor: pointer;
    transition: background 0.12s ease, border-color 0.12s ease;
    --mdc-icon-size: 22px;
  }
  .icon-picker-btn:hover {
    background: color-mix(in srgb, var(--ca-primary) 10%, transparent);
    border-color: color-mix(in srgb, var(--ca-primary) 30%, transparent);
  }
  .icon-picker-btn.selected {
    background: color-mix(in srgb, var(--ca-primary) 18%, transparent);
    border-color: var(--ca-primary);
    color: var(--ca-primary);
  }
  .icon-picker-custom {
    margin-top: 8px;
  }
  .icon-picker-custom > summary {
    cursor: pointer;
    font-size: 12px;
    color: var(--ca-secondary-text);
    padding: 4px 0;
    list-style: none;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .icon-picker-custom > summary::-webkit-details-marker { display: none; }
  .icon-picker-custom[open] > summary { color: var(--ca-primary); }
  .icon-picker-custom-body {
    margin-top: 6px;
  }
  .icon-picker-custom-body input {
    width: 100%;
    padding: 8px;
    border: 1px solid var(--ca-border);
    border-radius: 6px;
    background: var(--primary-background-color, #fafafa);
    color: var(--primary-text-color);
    font-size: 13px;
    font-family: inherit;
  }
  .icon-picker-custom-hint {
    font-size: 11px;
    color: var(--ca-secondary-text);
    margin-top: 4px;
    line-height: 1.4;
  }

  /* Log filter bar */
  .log-filter-bar {
    margin-bottom: 12px;
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
  }

  /* Compass */
  .compass-svg-root {
    display: block;
  }

  /* Temperature cell -- mode color is still inline because it's dynamic, but weight is consistent */
  .data-table td.temp-mode {
    font-weight: 600;
  }

  /* Responsive */
  @media (max-width: 768px) {
    .panel-container { padding: 8px; }
    .card-grid { grid-template-columns: 1fr; }
    .slide-panel { width: 100vw; }
    .form-row { grid-template-columns: 1fr; }
    .tab-bar button { padding: 10px 14px; font-size: 13px; }
    .data-table th, .data-table td { padding: 10px 12px; font-size: 13px; }
    .data-table td.row-chevron { display: none; }
    .data-table th.row-chevron-head { display: none; }
    /* Settings: sidebar collapses to horizontal scrollable pill strip */
    .settings-shell {
      flex-direction: column;
      gap: 12px;
    }
    .settings-nav {
      flex: 0 0 auto;
      /* Shell keeps align-items: flex-start; without stretch the strip grows to its content and never scrolls */
      align-self: stretch;
      flex-direction: row;
      position: static;
      padding: 6px;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      gap: 4px;
      /* Edge fade so users see there is more content to the side */
      -webkit-mask-image: linear-gradient(
        to right,
        transparent 0,
        black 18px,
        black calc(100% - 28px),
        transparent 100%
      );
      mask-image: linear-gradient(
        to right,
        transparent 0,
        black 18px,
        black calc(100% - 28px),
        transparent 100%
      );
      scrollbar-width: none;
      scroll-snap-type: x proximity;
    }
    .settings-nav::-webkit-scrollbar { display: none; }
    .settings-nav-btn {
      flex: 0 0 auto;
      padding: 8px 12px;
      font-size: 13px;
      scroll-snap-align: start;
    }
    .settings-nav-btn .settings-nav-label {
      overflow: visible;
      text-overflow: unset;
    }
    /* Sticky first column so the cover name stays visible when scrolling horizontally */
    .data-table th:first-child,
    .data-table td:first-child {
      position: sticky;
      left: 0;
      z-index: 1;
      background: var(--ca-card-bg);
      box-shadow: 2px 0 4px rgba(0, 0, 0, 0.15);
    }
    .data-table thead th:first-child {
      z-index: 2;
    }
    .data-table tbody tr:hover td:first-child,
    .data-table tbody tr.selected td:first-child {
      background: color-mix(in srgb, var(--ca-primary) 12%, var(--ca-card-bg));
    }
    .condition-card .cond-params { grid-template-columns: 1fr; }
    .panel-header {
      flex-direction: column;
      align-items: stretch;
      gap: 6px;
      padding: 12px 0 6px;
    }
    .header-left {
      justify-content: flex-start;
    }
    .header-right {
      justify-content: space-between;
      row-gap: 8px;
      padding-top: 6px;
      border-top: 1px solid var(--ca-border);
    }
    .info-bar {
      flex-basis: 100%;
      order: -1;
      font-size: 11px;
    }
  }
`;

/* ============================================================
 * Main panel component
 * ============================================================ */
// Number of grey backgrounds the styles define
const BACKGROUND_SHADES = 4;

// A stored accent colour, as the colour picker writes it
const ACCENT_COLOR = /^#[0-9a-f]{6}$/i;

// What a rule offers in the covers tab, as the backend stores it
const SHORTCUT_MODES = ["none", "with_conditions", "without_conditions"];

// Id of a rule that exists only in the panel until its first Save
const NEW_RULE_ID = "__new__";

// Symbol taking the place of sun and moon in a cover scene, per Home Assistant
// weather state. "peek" = the sun or moon shows behind the cloud.
const WEATHER_SYMBOLS = {
  partlycloudy: ["peek", "cloud"],
  cloudy: ["cloud"],
  "windy-variant": ["peek", "cloud"],
  rainy: ["cloud", "rain"],
  pouring: ["cloud", "rain"],
  snowy: ["cloud", "snow"],
  hail: ["cloud", "snow"],
  "snowy-rainy": ["cloud", "rain", "snow"],
  lightning: ["cloud", "storm"],
  "lightning-rainy": ["cloud", "rain", "storm"],
  fog: ["fog"],
};

// All symbols are drawn once, the classes of the scene decide which ones show
const WEATHER_SVG = '<svg width="32" height="36" viewBox="0 0 32 36" overflow="visible">'
  + '<g class="w-sym-peek"><circle class="w-peek-sun" cx="9" cy="3" r="9" fill="#ffc928"/><path class="w-peek-moon" fill="#f1f3d8" d="M10-7a10 10 0 1 0 10 14 8 8 0 0 1-10-14z"/></g>'
  + '<g class="w-sym-cloud" fill="#fff"><path d="M8 17a6 6 0 0 1-.6-12 8.500 8.500 0 0 1 16 1.500A5.300 5.300 0 0 1 24 17z"/></g>'
  + '<g class="w-sym-rain" stroke="#3d9be9" stroke-width="2.600" stroke-linecap="round"><path d="M8 21l-2 6M26 21l-2 6M12 29l-1.500 5M22 29l-1.500 5"/></g>'
  + '<g class="w-sym-snow" stroke="#fff" stroke-width="1.600" stroke-linecap="round"><path d="M10 21v7M7 22.800l6 3.400M13 22.800l-6 3.400M22 27v7M19 28.800l6 3.400M25 28.800l-6 3.400"/></g>'
  + '<g class="w-sym-storm" fill="#ffc928"><path d="M17 16l-6 10h4.500l-2 9 8.500-12h-5l3-7z"/></g>'
  + '<g class="w-sym-fog" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M4 8h20M8 15h21M3 22h19M9 29h19"/></g>'
  + '</svg>';

class ShutterMaticPanel extends HTMLElement {
  constructor() {
    super();
    this._initialized = false;
    this._delegationBound = false;
    this._hass = null;
    this._panel = null;
    this._config = null;
    this._activeTab = "covers";
    this._selectedCover = null;
    this._slideOpen = false;
    this._resetCoverDraft();
    this._resetEditDrafts();
    this._expandedRule = null;
    this._editingFacade = null;
    this._addingFacade = false;
    this._addingCover = false;
    this._addingScenario = false;
    this._editingScenario = null;
    this._confirmCallback = null;
    this._confirmMessage = "";
    this._confirmOptions = {};
    this._toastTimer = null;
    this._dragRuleId = null;
    this._dragOverId = null;
    this._error = null;
    this._latestVersion = null;
    this._logEntries = null;
    this._logFilter = null;
    this._liveRefreshTimer = null;
    this._condPreviewTimer = null;
    this._eventUnsub = null;
    this._eventDebounce = null;
    this._expandedSections = { base: true, sensors: true, advanced: false, tilt: false };
    this._activeSettingsSection = "general";
    this._keydownListener = (e) => this._handleKeyDown(e);


    this.attachShadow({ mode: "open" });
  }

  set narrow(narrow) {
    this._narrow = narrow;
    this._syncMenuButton();
  }

  // Same rule as Home Assistant's own menu button
  _syncMenuButton() {
    const hidden = this._narrow || this._hass?.dockedSidebar === "always_hidden";
    this.toggleAttribute("show-menu", !!hidden && !this._hass?.kioskMode);
  }

  set hass(hass) {
    const prevLang = this._hass?.language;
    this._hass = hass;
    this._syncMenuButton();
    if (!this._initialized) {
      this._initialize();
      return;
    }
    if (hass && hass.language !== prevLang) {
      this._render();
      return;
    }
    if (this._config) {
      const shell = this.shadowRoot ? this.shadowRoot.querySelector(".panel-container") : null;
      if (shell) this._updateRegion(shell, "header", this._renderHeaderContent());
      if (this._activeTab === "covers") this._updateLiveCells();
    }
  }

  set panel(panel) {
    this._panel = panel;
  }

  connectedCallback() {
    // Window-level so Escape works regardless of where focus sits
    window.addEventListener("keydown", this._keydownListener);
    // Re-attach subscriptions when the element is re-inserted (HA caches
    // custom panels and detaches/re-attaches them on navigation). _initialize
    // only runs once, so without this the real-time event push and the live
    // refresh stay dead after the first disconnect. Both calls are idempotent.
    if (this._initialized) {
      this._subscribeUpdates();
      if (this._isLiveTab()) this._startLiveRefresh();
      if (this._activeTab === "rules" && this._expandedRule) this._startCondPreview();
    }
  }

  disconnectedCallback() {
    window.removeEventListener("keydown", this._keydownListener);
    this._stopLiveRefresh();
    this._stopCondPreview();
    this._unsubscribeUpdates();
    this._removeHouseDragListeners();
    this._endCoverDrag();
  }

  /* ---------- i18n helper ---------- */
  // Language of the panel: the choice in the settings, else the one of Home Assistant
  _lang() {
    const chosen = this._config?.settings?.panel_language;
    if (chosen && chosen !== "auto" && I18N[chosen]) return chosen;
    const ha = String(this._hass?.language || "en");
    if (I18N[ha]) return ha;
    const base = ha.split("-")[0];
    return I18N[base] ? base : "en";
  }

  _t(key) {
    const dict = I18N[this._lang()];
    return dict[key] !== undefined ? dict[key] : (I18N.en[key] !== undefined ? I18N.en[key] : key);
  }

  _tt(section, key) {
    const dict = I18N[this._lang()];
    const s = dict[section] || I18N.en[section] || {};
    return s[key] !== undefined ? s[key] : ((I18N.en[section] || {})[key] || key);
  }

  _hint(key) {
    const text = this._t(key);
    if (text === key) return "";
    return `<details class="field-hint"><summary title="${this._t("show_hint")}" aria-label="${this._t("show_hint")}">${this._lucideIcon("info", 14)}</summary><div class="hint-body">${this._esc(text)}</div></details>`;
  }

  /* ---------- Lifecycle ---------- */
  _initialize() {
    this._initialized = true;
    this._subscribeUpdates();
    this._loadConfig();
  }

  _subscribeUpdates() {
    if (this._eventUnsub || !this._hass) return;
    this._hass.connection.subscribeEvents(() => {
      if (this._activeTab !== "covers" || !this._config) return;
      if (this._eventDebounce) clearTimeout(this._eventDebounce);
      this._eventDebounce = setTimeout(() => {
        this._eventDebounce = null;
        this._refreshLiveCovers();
      }, 500);
    }, "shutter_matic_updated").then((unsub) => {
      this._eventUnsub = unsub;
    }).catch((err) => {
      console.warn("Shutter Matic: failed to subscribe to update events", err);
    });
  }

  _unsubscribeUpdates() {
    if (this._eventUnsub) {
      this._eventUnsub();
      this._eventUnsub = null;
    }
    if (this._eventDebounce) {
      clearTimeout(this._eventDebounce);
      this._eventDebounce = null;
    }
  }

  /* ---------- WebSocket calls ---------- */
  async _ws(type, data) {
    if (!this._hass) return null;
    try {
      const msg = { type, ...(data ?? {}) };
      const result = await this._hass.callWS(msg);
      return result;
    } catch (err) {
      console.error("Shutter Matic WS error:", type, err);
      throw err;
    }
  }

  async _loadConfig() {
    this._error = null;
    this._render();
    try {
      this._config = await this._ws("shutter_matic/config");
      if (this._isLiveTab()) this._startLiveRefresh();
      this._render();
      this._checkForUpdate();
    } catch (e) {
      this._error = e.message || String(e);
      this._render();
    }
  }

  async _checkForUpdate() {
    if (!this._config || !this._config.version) return;
    if (this._config.settings && this._config.settings.update_check_enabled === false) return;
    try {
      const resp = await fetch("https://api.github.com/repos/gio-dot/shutter-matic/releases/latest", { headers: { Accept: "application/vnd.github.v3+json" } });
      if (!resp.ok) return;
      const data = await resp.json();
      const latest = (data.tag_name || "").replace(/^v/, "");
      if (latest && latest !== this._config.version) {
        this._latestVersion = latest;
        this._updateRegion(this.shadowRoot.querySelector(".panel-container"), "header", this._renderHeaderContent());
      }
    } catch (e) { /* silent */ }
  }

  _updateConfigFromResult(result) {
    if (result) {
      this._config = result;
      this._showToast();
      this._render({ keepFocusedField: true });
    }
  }

  /* ---------- Cover settings draft ---------- */
  // Nothing in the cover settings is written until Save is confirmed
  _resetCoverDraft() {
    this._coverDraft = {};
    this._coverRemovePending = false;
    this._coverSaveError = "";
  }

  _coverFieldValue(cover, field) {
    if (field === "preemptive_shading") return cover[field] !== false;
    if (["auto_enabled", "inverted", "inverted_tilt"].includes(field)) return !!cover[field];
    const value = cover[field];
    return value === undefined || value === "" ? null : value;
  }

  _setCoverDraft(field, value) {
    const cover = (this._config.covers || {})[this._selectedCover];
    if (!cover) return;
    if (value === this._coverFieldValue(cover, field)) delete this._coverDraft[field];
    else this._coverDraft[field] = value;
    this._coverSaveError = "";
    this._refreshSlideFooter();
  }

  _coverDirty() {
    return this._coverRemovePending || Object.keys(this._coverDraft).length > 0;
  }

  _coverFooterState() {
    const count = Object.keys(this._coverDraft).length;
    let text = count ? this._t("cover_unsaved").replace("{n}", count) : this._t("cover_no_changes");
    if (this._coverRemovePending) text = this._t("cover_remove_pending");
    if (this._savingCover) text = this._t("cover_saving");
    if (this._coverSaveError) text = this._t("cover_save_failed") + " " + this._coverSaveError;
    return { text, disabled: !this._coverDirty() || !!this._savingCover };
  }

  // Updates the footer in place: replacing the Save button while a field loses
  // focus would swallow the click on it
  _refreshSlideFooter() {
    const footer = this.shadowRoot?.querySelector(".slide-footer");
    if (!footer) return;
    const state = this._coverFooterState();
    footer.classList.toggle("dirty", this._coverDirty());
    footer.querySelector(".slide-footer-text").textContent = state.text;
    footer.querySelectorAll("button").forEach(button => { button.disabled = state.disabled; });
  }

  _renderSlideFooter() {
    const state = this._coverFooterState();
    const disabled = state.disabled ? " disabled" : "";
    return `<div class="slide-footer${this._coverDirty() ? " dirty" : ""}">
      <span class="slide-footer-text" role="status">${this._esc(state.text)}</span>
      <div class="slide-footer-actions">
        <button class="btn btn-secondary" data-action="cover-discard"${disabled}>${this._t("cover_discard")}</button>
        <button class="btn btn-primary" data-action="cover-save"${disabled}>${this._t("save")}</button>
      </div>
    </div>`;
  }

  // Closing never asks: whatever was not saved is dropped
  _closeSlide() {
    this._resetCoverDraft();
    this._slideOpen = false;
    this._selectedCover = null;
    this._render();
  }

  // "Label: old -> new" for every changed field, read from the rendered form
  _coverChangeLines(cover) {
    const lines = [];
    for (const [field, value] of Object.entries(this._coverDraft)) {
      const input = this.shadowRoot.querySelector(`.slide-panel [data-field="${field}"]`);
      const label = (input?.closest(".toggle-row")?.querySelector("span") || input?.closest(".form-group")?.querySelector("label"))?.textContent.trim() || field;
      const show = (v) => {
        if (typeof v === "boolean") return this._t(v ? "value_on" : "value_off");
        if (input?.tagName === "SELECT") {
          const option = Array.from(input.options).find(o => o.value === (v ?? ""));
          return option ? option.textContent : String(v ?? this._t("none"));
        }
        return v === null ? this._t("value_default") : String(v);
      };
      lines.push(`${label}: ${show(this._coverFieldValue(cover, field))} \u2192 ${show(value)}`);
    }
    return lines;
  }

  _onCoverSave() {
    const id = this._selectedCover;
    const cover = (this._config.covers || {})[id];
    if (!cover || !this._coverDirty() || this._savingCover) return;
    if (this._coverRemovePending) {
      this._showConfirm(this._t("cover_remove_confirm").replace("{name}", cover.name), () => this._deleteCover(id), { okLabel: this._t("cover_remove_ok") });
      return;
    }
    const changes = { ...this._coverDraft };
    this._showConfirm(this._t("cover_save_confirm").replace("{name}", cover.name), () => this._saveCover(id, changes), {
      okLabel: this._t("cover_save_ok"), okClass: "btn-primary", lines: this._coverChangeLines(cover),
    });
  }

  async _saveCover(entityId, changes) {
    await this._writeCover("shutter_matic/cover/update", { entity_id: entityId, ...changes });
  }

  async _deleteCover(entityId) {
    await this._writeCover("shutter_matic/cover/delete", { entity_id: entityId }, () => {
      if (this._selectedCover === entityId) { this._selectedCover = null; this._slideOpen = false; }
    });
  }

  // The draft survives a failed write, so nothing has to be entered again
  async _writeCover(command, data, onSuccess) {
    this._savingCover = true;
    this._refreshSlideFooter();
    try {
      const result = await this._ws(command, data);
      this._savingCover = false;
      if (this._selectedCover === data.entity_id) this._resetCoverDraft();
      if (onSuccess) onSuccess();
      this._updateConfigFromResult(result);
      this._refreshSlideFooter();
    } catch (e) {
      console.error("Save error:", e);
      this._savingCover = false;
      this._coverSaveError = e?.message || String(e);
      this._refreshSlideFooter();
    }
  }

  /* ---------- Toast ---------- */
  _showToast() {
    if (this._toastTimer) clearTimeout(this._toastTimer);
    const toast = this.shadowRoot.querySelector(".toast");
    if (!toast) return;
    const msg = toast.querySelector(".toast-msg");
    // Setting the text on show (not statically) makes role="status" announce it
    if (msg) msg.textContent = this._t("saved");
    // Force reflow so the countdown animation restarts on rapid re-shows
    toast.classList.remove("show");
    void toast.offsetWidth;
    toast.classList.add("show");
    this._toastTimer = setTimeout(() => {
      toast.classList.remove("show");
      if (msg) msg.textContent = "";
    }, 2000);
  }

  /* ---------- Confirm dialog ---------- */
  _showConfirm(message, callback, options = {}) {
    this._confirmOptions = options;
    this._confirmMessage = message;
    this._confirmCallback = callback;
    this._renderConfirm();
    // Move focus into the dialog so keyboard users can act on it
    setTimeout(() => this.shadowRoot.querySelector(".confirm-dialog [data-action=\"confirm-cancel\"]")?.focus(), 0);
  }

  _hideConfirm() {
    this._confirmMessage = "";
    this._confirmCallback = null;
    this._renderConfirm();
  }

  // Only the dialog is redrawn: values typed into the page behind it stay
  _renderConfirm() {
    const shell = this.shadowRoot.querySelector(".panel-container");
    if (shell) this._updateRegion(shell, "confirm", this._renderConfirmDialog());
  }

  // Writes only after the dialog is confirmed
  _confirmSave(message, command, data, onSuccess, lines) {
    this._showConfirm(message, async () => {
      try {
        const result = await this._ws(command, data);
        if (onSuccess) onSuccess();
        this._updateConfigFromResult(result);
      } catch (e) {
        console.error(e);
        alert(`${this._t("cover_save_failed")} ${e?.message || e}`);
      }
    }, { okLabel: this._t("cover_save_ok"), okClass: "btn-primary", lines });
  }

  /* ---------- Rule and scenario drafts ---------- */
  // Edits stay here until Save is confirmed; leaving drops them silently
  _resetEditDrafts() {
    this._ruleDraft = null;
    this._scenarioDrafts = {};
  }

  _editableRule(ruleId) {
    if (this._ruleDraft?.id === ruleId) return this._ruleDraft;
    const rule = (this._config.rules || {})[ruleId];
    if (!rule) return null;
    this._ruleDraft = JSON.parse(JSON.stringify(rule));
    return this._ruleDraft;
  }

  // Nothing is created in Home Assistant yet, so no cover can move
  _startNewRule() {
    this._ruleDraft = {
      id: NEW_RULE_ID, name: "", enabled: true, condition_operator: "and",
      facade_ids: [], cover_ids: [], cover_positions: {}, conditions: [],
      target_position: 0, target_tilt_position: null,
    };
    this._expandedRule = NEW_RULE_ID;
    this._render();
    this._startCondPreview();
    this.shadowRoot.querySelector(`[data-action="rule-field"][data-id="${NEW_RULE_ID}"][data-field="name"]`)?.focus();
  }

  _cancelNewRule() {
    this._ruleDraft = null;
    this._expandedRule = null;
    this._stopCondPreview();
    this._render();
  }

  // Copies the fields of the open editor into the draft before it is redrawn
  _syncRuleDraft() {
    const id = this._ruleDraft?.id;
    if (!id || !this.shadowRoot.querySelector(`[data-action="rule-save"][data-id="${id}"]`)) return;
    const data = this._collectRuleEditorData(this.shadowRoot, id);
    if (!data) return;
    const { rule_id, ...fields } = data;
    Object.assign(this._ruleDraft, fields);
  }

  /* ---------- Main render ---------- */
  _render({ keepFocusedField = false } = {}) {
    const root = this.shadowRoot;
    this._applyAccent();
    const shade = this._shade(this._config?.settings?.background_shade);
    if (shade) this.setAttribute("data-shade", String(shade));
    else this.removeAttribute("data-shade");

    // Full render when no shell exists, loading/error, or shell has no regions yet
    const shell = root.querySelector(".panel-container");
    if (!shell || !this._config || this._error || !shell.querySelector("[data-region]")) {
      this._fullRender();
      return;
    }

    this._syncRuleDraft();

    // Partial render: update regions individually
    this._updateRegion(shell, "header", this._renderHeaderContent());
    this._updateRegion(shell, "tabs", this._renderTabsContent());
    this._updateRegion(shell, "content", this._renderContent());
    this._updateSlideOut(shell, keepFocusedField);
    this._updateRegion(shell, "confirm", this._renderConfirmDialog());
    this._queueFacadePreview();
  }

  // Replaces the theme's primary colour inside this panel only. Everything
  // coloured with it follows, also the Home Assistant elements in the panel.
  _applyAccent() {
    const color = this._config?.settings?.accent_color;
    if (ACCENT_COLOR.test(color || "")) {
      const rgb = [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16)).join(", ");
      this.style.setProperty("--primary-color", color);
      this.style.setProperty("--rgb-primary-color", rgb);
    } else {
      this.style.removeProperty("--primary-color");
      this.style.removeProperty("--rgb-primary-color");
    }
  }

  _themeColor() {
    const color = getComputedStyle(document.documentElement).getPropertyValue("--primary-color").trim();
    return ACCENT_COLOR.test(color) ? color : "#03a9f4";
  }

  // The hidden field carries the setting: empty = follow the theme
  _renderAccentField(stored, hint) {
    const color = ACCENT_COLOR.test(stored || "") ? stored : "";
    return `<div class="form-group">
          <label>${this._t("settings_accent_color")}</label>
          <div class="accent-row">
            <input type="color" value="${color || this._themeColor()}" data-action="accent-pick" aria-label="${this._t("settings_accent_color")}">
            <span class="accent-value">${color}</span>
            <button type="button" class="btn btn-secondary btn-sm" data-action="accent-theme">${this._t("settings_accent_theme")}</button>
            <input type="hidden" value="${color}" data-settings-field="accent_color">
          </div>
          ${hint(this._t("settings_accent_color_hint"))}
        </div>`;
  }

  // Only the form changes here; the panel takes the colour over on Save
  _setAccentDraft(color) {
    const field = this.shadowRoot.querySelector('[data-settings-field="accent_color"]');
    if (!field) return;
    field.value = color;
    this.shadowRoot.querySelector('[data-action="accent-pick"]').value = color || this._themeColor();
    this.shadowRoot.querySelector(".accent-value").textContent = color;
  }

  // 0 = background of the theme, 1 to 4 = greys from darkest to lightest
  _shade(value) {
    const shade = Number(value);
    return Number.isInteger(shade) && shade >= 1 && shade <= BACKGROUND_SHADES ? shade : 0;
  }

  _renderShadeField(stored, hint) {
    const current = this._shade(stored);
    let buttons = "";
    for (let shade = 0; shade <= BACKGROUND_SHADES; shade++) {
      const name = shade ? `${this._t("settings_background_grey")} ${shade}` : this._t("settings_background_theme");
      buttons += `<button type="button" class="shade-btn${shade === current ? " selected" : ""}" data-action="shade-pick" data-shade="${shade}" aria-pressed="${shade === current}"><span class="shade-swatch shade-${shade}"></span>${name}</button>`;
    }
    return `<div class="form-group">
          <label>${this._t("settings_background")}</label>
          <div class="shade-row">${buttons}</div>
          <input type="hidden" value="${current}" data-settings-field="background_shade">
          ${hint(this._t("settings_background_hint"))}
        </div>`;
  }

  // Only the form changes here; the panel takes the background over on Save
  _setShadeDraft(value) {
    const field = this.shadowRoot.querySelector('[data-settings-field="background_shade"]');
    if (!field) return;
    field.value = String(this._shade(value));
    this.shadowRoot.querySelectorAll('[data-action="shade-pick"]').forEach(button => {
      const selected = button.dataset.shade === field.value;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  _updateRegion(shell, name, html) {
    const el = shell.querySelector(`[data-region="${name}"]`);
    if (el) el.innerHTML = html;
  }

  // A save result arriving while a field of the open cover has focus leaves
  // the slide-out alone: the DOM already shows the user's input, replacing it
  // drops focus and closes the mobile keyboard. Renders the user triggered
  // (section toggle, close) must not be swallowed, iOS keeps a field focused
  // when a non-focusable element is tapped. Keep the scroll position, a new
  // .slide-body starts at the top.
  _updateSlideOut(shell, keepFocusedField = false) {
    const region = shell.querySelector('[data-region="slideout"]');
    if (!region) return;
    const shown = region.querySelector(".slide-panel")?.dataset.cover;
    const sameCover = this._slideOpen && !!this._selectedCover && shown === this._selectedCover;
    const active = this.shadowRoot.activeElement;
    const editing = active && region.contains(active) && active.matches("input, select, textarea");
    if (editing && sameCover && keepFocusedField) return;
    // The field gets replaced: commit the edit first, removing a focused
    // field fires no change event per spec (Chrome does, others may not)
    if (editing) active.blur();
    const scrollTop = sameCover ? (region.querySelector(".slide-body")?.scrollTop ?? 0) : 0;
    region.innerHTML = this._renderSlideOut();
    const body = region.querySelector(".slide-body");
    if (body && scrollTop) body.scrollTop = scrollTop;
  }

  // Touch tap outside the focused slide-out field leaves it like a desktop
  // click does: commits the value and hides the keyboard. iOS keeps the focus
  // on taps on non-focusable elements. Scrolling ends in pointercancel.
  _leaveFieldOnTap(e) {
    if (e.pointerType === "mouse") return;
    const active = this.shadowRoot.activeElement;
    if (!active || !active.matches("input, select, textarea") || !active.closest(".slide-panel")) return;
    const path = e.composedPath();
    if (path.includes(active)) return;
    // Another field takes the focus itself, blurring first would flicker the keyboard
    const target = path[0];
    if (target instanceof Element && target.closest("input:not([type=checkbox]), select, textarea")) return;
    active.blur();
  }

  _fullRender() {
    const root = this.shadowRoot;

    let html = `<style>${PANEL_STYLES}</style>`;
    html += '<div class="panel-container">';

    if (!this._config && !this._error) {
      html += `<div class="state-msg"><div class="spinner"></div><div>${this._t("loading")}</div></div>`;
      html += '</div>';
      root.innerHTML = html;
      this._setupDelegation();
      return;
    }

    if (this._error) {
      html += '<div class="state-msg">';
      html += '<div class="state-msg-icon">!</div>';
      html += `<div>${this._t("error_load")}</div>`;
      html += `<button class="btn btn-primary mt-16" data-action="retry">${this._t("retry")}</button>`;
      html += '</div></div>';
      root.innerHTML = html;
      this._setupDelegation();
      return;
    }

    html += `<div class="panel-header" data-region="header" role="banner">${this._renderHeaderContent()}</div>`;
    html += `<div class="tab-bar" data-region="tabs" role="navigation" aria-label="${this._t("nav_label")}">${this._renderTabsContent()}</div>`;
    html += `<div class="tab-content" data-region="content" role="main">${this._renderContent()}</div>`;
    html += `<div data-region="slideout">${this._renderSlideOut()}</div>`;
    html += `<div data-region="confirm">${this._renderConfirmDialog()}</div>`;
    html += '</div>';
    html += `<div class="toast" role="status"><span class="toast-msg"></span><span class="toast-progress"></span></div>`;

    root.innerHTML = html;
    this._setupDelegation();
  }

  _renderHeaderContent() {
    const activeScenario = this._getActiveScenario();
    const version = this._config ? this._config.version : "";
    const enabled = this._config ? this._config.enabled !== false : true;
    let html = '<div class="header-left">';
    html += '<button class="menu-btn" data-action="toggle-menu" aria-label="' + this._t("title") + '">' + this._lucideIcon("menu", 24) + '</button>';
    html += '<h1>' + this._t("title") + '</h1>';
    if (this._latestVersion) {
      const v = this._esc(version);
      const latest = this._esc(this._latestVersion);
      html += ' <a class="update-badge" href="https://github.com/gio-dot/shutter-matic/releases/tag/v' + latest + '" target="_blank" rel="noopener noreferrer" title="' + this._t("update_badge_title") + '">v' + v + ' → v' + latest + '</a>';
    } else if (version) {
      const v = this._esc(version);
      html += ' <a class="version-info" href="https://github.com/gio-dot/shutter-matic/releases/tag/v' + v + '" target="_blank" rel="noopener noreferrer" title="' + this._t("version_link_title") + '">v' + v + '</a>';
    }
    html += '</div><div class="header-right">';
    html += this._renderInfoBarInline();
    if (activeScenario) {
      html += '<span class="scenario-badge">' + (activeScenario.icon ? '<ha-icon icon="' + this._esc(activeScenario.icon) + '" class="scenario-badge-icon"></ha-icon>' : '') + this._esc(activeScenario.name) + '</span>';
    }
    html += '<div class="master-switch" title="' + this._t("master_enabled_hint") + '">';
    html += '<span class="master-label">' + this._t("master_enabled") + '</span>';
    html += '<label class="master-toggle">';
    html += '<input type="checkbox" ' + (enabled ? 'checked ' : '') + 'data-action="master-toggle">';
    html += '<span class="toggle-slider"></span>';
    html += '</label>';
    html += '</div>';
    html += '</div>';
    return html;
  }

  _renderTabsContent() {
    const tabs = ["covers", "rules", "scenarios", "settings", "log"];
    let html = '';
    for (const tab of tabs) {
      const isActive = this._activeTab === tab;
      html += '<button class="' + (isActive ? " active" : "") + '" data-tab="' + tab + '"' + (isActive ? ' aria-current="true"' : '') + '>' + this._tt("tabs", tab) + '</button>';
    }
    return html;
  }

  // Today as the workday sensor sees it, plus the next holiday on a weekday
  _workdayWidget() {
    const entity = this._config?.settings?.workday_sensor;
    const state = entity ? this._hass?.states?.[entity]?.state : null;
    if (state !== "on" && state !== "off") return "";
    const now = new Date();
    const weekend = now.getDay() === 0 || now.getDay() === 6;
    const key = state === "on" ? "info_workday" : (weekend ? "info_weekend" : "info_holiday");
    let text = this._t(key);
    const next = this._config.next_holiday;
    if (next) {
      const [year, month, day] = next.split("-").map(Number);
      const date = new Date(year, month - 1, day);
      if (date > now) {
        const label = date.toLocaleDateString(this._lang(), { weekday: "short", day: "numeric", month: "short" });
        text += " · " + this._t("info_next_holiday").replace("{date}", label);
      }
    }
    const cls = key === "info_holiday" ? "info-widget info-widget-highlight" : "info-widget";
    return `<span class="${cls} info-workday" title="${this._esc(this._t("info_workday_title"))}">${this._lucideIcon("calendar", 14)}<span class="info-widget-value">${this._esc(text)}</span></span>`;
  }

  _renderInfoBarInline() {
    const sunState = this._hass?.states ? this._hass.states["sun.sun"] : null;
    const settings = this._config ? this._config.settings || {} : {};
    const tempEntity = settings.outdoor_temp_sensor;
    const tempState = tempEntity && this._hass?.states ? this._hass.states[tempEntity] : null;
    const tempVal = tempState && tempState.state !== "unavailable" && tempState.state !== "unknown" ? parseFloat(tempState.state) : null;
    const az = sunState && sunState.attributes ? sunState.attributes.azimuth : null;
    const el = sunState && sunState.attributes ? sunState.attributes.elevation : null;
    const weatherEntity = settings.weather_entity;
    const weatherState = weatherEntity && this._hass?.states ? this._hass.states[weatherEntity] : null;
    const weatherVal = weatherState && weatherState.state !== "unavailable" && weatherState.state !== "unknown" ? weatherState.state : null;
    const solarEntity = settings.solar_sensor;
    const solarState = solarEntity && this._hass?.states ? this._hass.states[solarEntity] : null;
    const solarVal = solarState && solarState.state !== "unavailable" && solarState.state !== "unknown" ? parseFloat(solarState.state) : null;
    const workday = this._workdayWidget();
    if (az == null && el == null && tempVal == null && weatherVal == null && solarVal == null && !workday) return '';
    const belowHorizon = el != null && el < 0;
    const sunIcon = belowHorizon
      ? '<svg class="info-bar-icon" width="14" height="14" viewBox="0 0 24 24"><path d="M12 2a9.9 9.9 0 00-3.24.53A7 7 0 0015 9a7 7 0 01-6.47 6.97A9.98 9.98 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2z" fill="currentColor" opacity="0.65"/></svg>'
      : this._sunIconSvg(14);
    let widgets = [];
    if (az != null && el != null) {
      const sunTitle = this._t("info_sun_title") || "Sonnenposition";
      widgets.push('<span class="info-widget" title="' + this._esc(sunTitle) + '">' + sunIcon + '<span class="info-widget-value">' + Number(az).toFixed(1) + '\u00B0 / ' + Number(el).toFixed(1) + '\u00B0</span></span>');
    }
    if (tempVal != null) {
      const tempTitle = this._t("info_outdoor_title") || "Au\u00DFentemperatur";
      const thermoIcon = '<svg class="info-bar-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/></svg>';
      widgets.push('<span class="info-widget" title="' + this._esc(tempTitle) + '">' + thermoIcon + '<span class="info-widget-value">' + tempVal.toFixed(1) + ' \u00B0C</span></span>');
    }
    if (weatherVal != null) {
      const weatherKey = "weather_" + String(weatherVal).replace(/-/g, "_");
      const translated = this._t(weatherKey);
      const weatherLabel = translated && translated !== weatherKey ? translated : String(weatherVal);
      widgets.push('<span class="info-widget" title="' + this._esc(weatherLabel) + '">' + this._weatherIconSvg(weatherVal) + '<span class="info-widget-value">' + this._esc(weatherLabel) + '</span></span>');
    }
    if (solarVal != null) {
      const threshold = settings.solar_threshold ?? 0;
      const exceeded = threshold > 0 && solarVal > threshold;
      const unit = solarState.attributes && solarState.attributes.unit_of_measurement ? ' ' + solarState.attributes.unit_of_measurement : '';
      const solarTitle = exceeded ? (this._t("info_solar_exceeded_title") || "Solar \u00FCber Schwellwert \u2013 Beschattung aktiv") : (this._t("info_solar_title") || "Solarintensit\u00E4t");
      const activityIcon = '<svg class="info-bar-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.5.5 0 0 1-.96 0L9.24 2.18a.5.5 0 0 0-.96 0l-2.35 8.36A2 2 0 0 1 4 12H2"/></svg>';
      const cls = exceeded ? 'info-widget info-widget-highlight' : 'info-widget';
      widgets.push('<span class="' + cls + '" title="' + this._esc(solarTitle) + '">' + activityIcon + '<span class="info-widget-value">' + solarVal.toFixed(0) + this._esc(unit) + (exceeded ? ' \u25B2' : '') + '</span></span>');
    }
    if (workday) widgets.push(workday);
    return '<span class="info-bar">' + widgets.join('') + '</span>';
  }

  _posBar(pos, variant) {
    if (pos == null) return '\u2013';
    const p = Math.max(0, Math.min(100, pos));
    const cls = variant ? ' pos-bar-' + variant : '';
    return '<span class="pos-bar' + cls + '"><span class="pos-bar-track"><span class="pos-bar-fill" style="width:' + p + '%"></span></span><span class="pos-bar-label">' + pos + '%</span></span>';
  }

  _sunIconSvg(size = 14) {
    return '<svg class="sun-icon-svg" width="' + size + '" height="' + size + '" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="1" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.78" y2="4.22"/></g></svg>';
  }

  // Lucide-based weather icon by HA weather state
  _weatherIconSvg(state, size = 14) {
    const a = 'none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round';
    const paths = {
      sunny: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
      clear_night: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
      cloudy: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
      partlycloudy: '<path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>',
      rainy: '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/>',
      pouring: '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/>',
      snowy: '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M8 15h.01"/><path d="M8 19h.01"/><path d="M12 17h.01"/><path d="M12 21h.01"/><path d="M16 15h.01"/><path d="M16 19h.01"/>',
      snowy_rainy: '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M11 20v2"/><path d="M8 18h.01"/><path d="M16 18h.01"/>',
      fog: '<path d="M3 5h18"/><path d="M3 10h18"/><path d="M3 15h18"/><path d="M3 20h18"/>',
      windy: '<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>',
      windy_variant: '<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>',
      lightning: '<path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 9"/><path d="m13 12-3 5h4l-3 5"/>',
      lightning_rainy: '<path d="M16 14v6"/><path d="M8 14v6"/><path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 9"/><path d="m13 12-3 5h4l-3 5"/>',
      hail: '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v2"/><path d="M8 14v2"/><path d="M16 20h.01"/><path d="M8 20h.01"/><path d="M12 16v2"/><path d="M12 22h.01"/>',
      exceptional: '<path d="M12 9v4"/><path d="M12 17h.01"/><circle cx="12" cy="12" r="10"/>'
    };
    const key = String(state || "").replace(/-/g, "_");
    const p = paths[key] || paths.cloudy;
    return '<svg class="info-bar-icon" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="' + a + '">' + p + '</svg>';
  }

  // Lucide-style inline SVG icons for settings sections
  _lucideIcon(name, size = 16) {
    const a = 'none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round';
    const paths = {
      house: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
      gauge: '<path d="M12 16v-4"/><path d="M12 8h.01"/><circle cx="12" cy="12" r="10"/>',
      thermometer: '<path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/>',
      wind: '<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>',
      cog: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
      archive: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
      menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
      info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
      calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
      sliders: '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
      trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/>',
      play: '<polygon points="6 3 20 12 6 21 6 3" fill="currentColor"/>',
      copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
      move_vertical: '<polyline points="8 18 12 22 16 18"/><polyline points="8 6 12 2 16 6"/><line x1="12" x2="12" y1="2" y2="22"/>',
      facades: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h3"/><path d="M13 7h3"/><path d="M8 11h3"/><path d="M13 11h3"/><path d="M10 21v-5h4v5"/>',
      activity: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.5.5 0 0 1-.96 0L9.24 2.18a.5.5 0 0 0-.96 0l-2.35 8.36A2 2 0 0 1 4 12H2"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>'
    };
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="' + a + '">' + (paths[name] || '') + '</svg>';
  }

  _renderContent() {
    switch (this._activeTab) {
      case "covers": return this._renderCovers();
      case "rules": return this._renderRules();
      case "scenarios": return this._renderScenarios();
      case "settings": return this._renderSettings();
      case "log": return this._renderLog();
      default: return '';
    }
  }

  _renderConfirmDialog() {
    if (!this._confirmCallback) return '';
    const options = this._confirmOptions || {};
    const lines = options.lines?.length
      ? '<ul class="confirm-lines">' + options.lines.map(line => '<li>' + this._esc(line) + '</li>').join('') + '</ul>' : '';
    const table = options.table?.length
      ? '<div class="confirm-table-wrap"><table class="confirm-table"><thead><tr><th>' + this._esc(options.tableHead?.[0] ?? "")
        + '</th><th>' + this._esc(options.tableHead?.[1] ?? "") + '</th></tr></thead><tbody>'
        + options.table.map(row => '<tr' + (row.muted ? ' class="muted"' : '') + '><td>' + this._esc(row.name) + '</td><td>' + this._esc(row.value) + '</td></tr>').join('')
        + '</tbody></table></div>' : '';
    return '<div class="confirm-overlay" data-action="confirm-cancel">'
      + '<div class="confirm-dialog" role="alertdialog" aria-modal="true" aria-label="' + this._esc(this._confirmMessage) + '">'
      + '<p>' + (options.messageHtml ?? this._esc(this._confirmMessage)) + '</p>' + table + lines
      + '<div class="actions">'
      + '<button class="btn ' + (options.cancelClass || "btn-secondary") + '" data-action="confirm-cancel">' + this._esc(options.cancelLabel || this._t("cancel")) + '</button>'
      + '<button class="btn ' + (options.okClass || "btn-danger") + '" data-action="confirm-ok">' + this._esc(options.okLabel || this._t("delete")) + '</button>'
      + '</div></div></div>';
  }

  /* ============================================================
   * TAB: Covers
   * ============================================================ */
  _renderCovers() {
    const covers = this._config.covers || {};
    const entries = Object.values(covers);
    const available = this._config.available_covers || [];

    let html = '';

    // Collapsible add covers section
    if (available.length > 0) {
      if (this._addingCover) {
        html += '<div class="card mb-16"><div class="card-header">';
        html += `<span>${this._t("cover_add")}</span>`;
        html += `<button class="btn-icon" data-action="cover-add-cancel" title="${this._t("cancel")}">&#10005;</button>`;
        html += '</div>';
        html += '<div class="card-body"><div class="form-row">';
        html += `<select id="cover-add-select" class="add-cover-select" multiple>`;
        for (const a of available) {
          html += `<option value="${this._esc(a.entity_id)}">${this._esc(a.name)} (${this._esc(a.entity_id)})</option>`;
        }
        html += '</select></div>';
        html += `<div class="form-row mt-8"><button class="btn btn-primary" data-action="cover-add">${this._t("add")}</button></div>`;
        html += '</div></div>';
      }
    }
    const addButton = available.length > 0 && !this._addingCover
      ? `<button class="ms-item cover-add-btn" data-action="cover-add-start">+ ${this._t("cover_add")}</button>` : "";

    if (entries.length === 0 && !this._addingCover) {
      return html + (addButton ? `<div class="cover-toolbar multi-select">${addButton}</div>` : "") + `<div class="empty-state">${this._t("none")}</div>`;
    }

    const sk = this._coverSort.key, sd = this._coverSort.dir;
    html += `<div class="cover-toolbar multi-select"><label class="cover-sort"><span>${this._t("cover_sort")}</span><select data-action="cover-sort-select">`;
    for (const [key, label] of [["name", "name"], ["facade", "cover_facade"], ["status", "cover_status"], ["temp", "cover_temp"], ["manual", "cover_sort_manual"]]) {
      html += `<option value="${key}"${sk === key ? " selected" : ""}>${this._t(label)}</option>`;
    }
    html += "</select></label>";
    // The manual order has no direction
    if (sk !== "manual") {
      html += `<button class="ms-item cover-sort-dir" data-action="cover-sort" data-sort="${this._esc(sk)}" title="${this._t("cover_sort_reverse")}" aria-label="${this._t("cover_sort_reverse")}">${sd === "asc" ? "▲" : "▼"}</button>`;
    }
    html += this._renderRunShortcuts() + addButton + '</div>';

    const sorted = this._sortedCovers();

    html += `<div class="cover-grid${this._config.settings?.slider_drag_only ? " drag-only" : ""}">`;
    for (const c of sorted) html += this._renderCoverCard(c, sk === "manual");
    html += '</div>';
    return html;
  }

  // Play buttons of the rules that asked for a place in this tab
  _renderRunShortcuts() {
    const rules = Object.values(this._config.rules || {})
      .filter(r => r.shortcut === "with_conditions" || r.shortcut === "without_conditions")
      .sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
    if (!rules.length) return "";
    const buttons = rules.map(r => {
      const checked = r.shortcut === "with_conditions";
      return `<button class="run-chip${checked ? "" : " forced"}" data-action="rule-run" data-id="${this._esc(r.id)}"${checked ? ' data-check="1"' : ""} title="${this._t(checked ? "rule_shortcut_with" : "rule_shortcut_without")}">${this._lucideIcon("play", 12)}${this._esc(r.name)}</button>`;
    });
    return `<span class="run-shortcuts"><span>${this._t("cover_run_rules")}</span>${buttons.join("")}</span>`;
  }

  /* ---------- Cover order ---------- */
  // Pointer events instead of HTML5 drag and drop, which touch screens lack
  _handleCoverDragStart(e) {
    const grip = e.target.closest?.("[data-cover-drag]");
    if (!grip || (e.pointerType === "mouse" && e.button !== 0)) return;
    e.preventDefault();
    this._endCoverDrag();
    const card = grip.closest(".cover-card");
    const id = grip.dataset.coverDrag;
    const start = { x: e.clientX, y: e.clientY, top: card.getBoundingClientRect().top };
    const pointer = { x: e.clientX, y: e.clientY };
    let target = null;
    card.style.cssText = "position: relative; z-index: 50; pointer-events: none; opacity: 0.85;";
    const follow = () => {
      // The card's own offset is part of its rect, so scrolling is picked up too
      const current = card.getBoundingClientRect().top - (card._dragY || 0);
      card._dragY = pointer.y - start.y + start.top - current;
      card.style.transform = `translate(${pointer.x - start.x}px, ${card._dragY}px)`;
      const found = this.shadowRoot.elementFromPoint(pointer.x, pointer.y)?.closest("[data-card]");
      target = found && found !== card ? found : null;
      this.shadowRoot.querySelectorAll(".cover-card").forEach(c => c.classList.toggle("drag-over", c === target));
    };
    // Scroll while the pointer rests near the top or bottom edge
    const timer = setInterval(() => {
      const step = pointer.y < 70 ? -14 : pointer.y > window.innerHeight - 70 ? 14 : 0;
      if (!step) return;
      this._scrollParent().scrollBy(0, step);
      follow();
    }, 30);
    const move = (ev) => {
      if (ev.pointerId !== e.pointerId) return;
      pointer.x = ev.clientX;
      pointer.y = ev.clientY;
      follow();
    };
    const finish = (ev) => {
      if (ev.pointerId !== e.pointerId) return;
      const dropOn = ev.type === "pointerup" ? target?.dataset.card : null;
      this._endCoverDrag();
      if (dropOn) this._moveCover(id, this._sortedCovers().findIndex(c => c.entity_id === dropOn));
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
    this._coverDragCleanup = () => {
      clearInterval(timer);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
      card.style.cssText = "";
      delete card._dragY;
      this.shadowRoot.querySelectorAll(".cover-card").forEach(c => c.classList.remove("drag-over"));
    };
  }

  _endCoverDrag() {
    this._coverDragCleanup?.();
    this._coverDragCleanup = null;
  }

  // The element that scrolls the panel, looking through shadow roots
  _scrollParent() {
    let node = this;
    while (node) {
      if (node instanceof Element && node.scrollHeight > node.clientHeight && /auto|scroll/.test(getComputedStyle(node).overflowY)) return node;
      node = node.parentNode || node.host;
    }
    return document.scrollingElement || document.documentElement;
  }
  // Sort choice and manual order are stored in Home Assistant, so every
  // device shows the same
  get _coverSort() {
    return this._config?.cover_sort || { key: "name", dir: "asc" };
  }

  _sortedCovers() {
    const entries = Object.values(this._config.covers || {});
    const { key: sk, dir: sd } = this._coverSort;
    if (sk === "manual") {
      const order = this._config.cover_order || [];
      // Covers added since the last arrangement go to the end, by name
      const rank = (c) => { const i = order.indexOf(c.entity_id); return i === -1 ? order.length : i; };
      return entries.sort((a, b) => rank(a) - rank(b) || String(a.name).localeCompare(String(b.name)));
    }
    return entries.sort((a, b) => {
      let va, vb;
      switch (sk) {
        case "facade": va = this._getFacadeName(a.facade_id); vb = this._getFacadeName(b.facade_id); break;
        case "status": va = a.status || "auto"; vb = b.status || "auto"; break;
        case "temp": {
          const ta = this._coverTemp(a) ?? -999;
          const tb = this._coverTemp(b) ?? -999;
          return sd === "asc" ? ta - tb : tb - ta;
        }
        default: va = a.name || ""; vb = b.name || "";
      }
      const cmp = String(va).localeCompare(String(vb), "de", { sensitivity: "base" });
      return sd === "asc" ? cmp : -cmp;
    });
  }

  async _saveCoverSort(changes) {
    // Show the new order at once, the stored config follows
    if (changes.key) this._config.cover_sort = { key: changes.key, dir: changes.dir };
    if (changes.order) this._config.cover_order = changes.order;
    this._render();
    try {
      const result = await this._ws("shutter_matic/cover/sort", changes);
      if (result) { this._config = result; this._render({ keepFocusedField: true }); }
    } catch (e) { console.error(e); }
  }

  _onCoverSortClick(key) {
    const current = this._coverSort;
    const dir = current.key === key && key !== "manual" && current.dir === "asc" ? "desc" : "asc";
    const changes = { key, dir };
    // The first manual arrangement starts from what is on screen
    if (key === "manual" && !(this._config.cover_order || []).length) changes.order = this._sortedCovers().map(c => c.entity_id);
    this._saveCoverSort(changes);
  }

  _moveCover(entityId, toIndex) {
    const order = this._sortedCovers().map(c => c.entity_id);
    const from = order.indexOf(entityId);
    if (from === -1 || toIndex < 0 || toIndex >= order.length || from === toIndex) return;
    order.splice(from, 1);
    order.splice(toIndex, 0, entityId);
    this._saveCoverSort({ order });
  }

  /* ---------- Cover mosaic card ---------- */
  _renderCoverCard(c, manual = false) {
    const id = this._esc(c.entity_id);
    const view = this._coverView(c);
    const pos = view.position;
    let html = `<article class="cover-card edge-${this._esc(view.status)}" data-card="${id}">`;
    html += '<div class="cc-head">';
    if (manual) html += `<span class="cc-grip" data-cover-drag="${id}" title="${this._t("cover_drag")}" aria-hidden="true">&#8942;&#8942;</span>`;
    html += `<button class="cc-name" data-action="select-cover" data-id="${id}" data-live-name="${id}">${this._esc(c.name)}</button>`;
    html += `<label class="toggle cc-auto" title="${this._t("cover_auto_switch")}"><input type="checkbox" data-action="cover-auto" data-id="${id}"${c.auto_enabled === false ? "" : " checked"} aria-label="${this._esc(c.name)} - ${this._t("cover_auto_switch")}"><span class="toggle-slider"></span></label>`;
    html += '</div>';
    html += '<div class="cc-body">';
    html += `<button class="${view.sceneClass}" data-action="select-cover" data-id="${id}" data-live-scene="${id}" aria-label="${this._esc(c.name)}">
      <span class="cc-stars"></span><span class="cc-moon"></span><span class="cc-sun"></span><span class="cc-weather">${WEATHER_SVG}</span>
      <span class="cc-window"><span class="cc-glass"></span><span class="cc-shutter" style="height:${100 - (pos ?? 100)}%"></span></span>
      <span class="cc-box"></span>
    </button>`;
    html += '<div class="cc-side">';
    html += `<div class="cc-status" data-live-status="${id}">${view.statusHtml}</div>`;
    html += `<div class="cc-facade" data-live-facade="${id}">${view.facadeHtml}</div>`;
    html += `<div class="cc-pos" data-live-position="${id}">${view.positionHtml}</div>`;
    html += `<div class="cc-temp" data-live-temp="${id}" title="${this._esc(view.tempTitle)}" style="color:${view.tempColor}">${view.temp}</div>`;
    html += '</div></div>';
    const steps = this._sliderSteps();
    html += `<div class="cc-slider-box"><input class="cc-slider" type="range" min="0" max="${steps.length - 1}" step="1" value="${this._sliderIndex(pos ?? 0)}" style="--fill: ${this._sliderIndex(pos ?? 0) / (steps.length - 1) * 100}%"${view.canMove ? "" : " disabled"} data-cover-slider="${id}" aria-label="${this._esc(c.name)} - ${this._t("cover_position")}" title="${this._t("cover_slider_hint")}"></div>`;
    html += `<div class="cc-rules" data-live-rule="${id}">${view.ruleHtml}</div>`;
    html += '</article>';
    return html;
  }

  _coverTemp(c) {
    const sensor = c.indoor_temp_sensor || (this._config.settings || {}).indoor_temp_sensor;
    const state = sensor && this._hass?.states ? this._hass.states[sensor] : null;
    const value = state ? parseFloat(state.state) : NaN;
    return Number.isFinite(value) ? value : null;
  }

  // Logical position (0 = closed, 100 = open), independent of inversion
  _logicalPosition(c, raw) {
    const value = this._num(raw, null);
    if (value === null) return null;
    return c.inverted ? 100 - value : value;
  }

  // Scene classes for the weather: a symbol instead of sun and moon, and a grey
  // sky unless one of them still peeks out. Where the sun or moon peeks out the symbol
  // behaves like the sun: by day only on the covers the sun is on, at night on all
  _weatherClasses(weather, sunShown) {
    const symbols = WEATHER_SYMBOLS[weather];
    if (!symbols) return [];
    if (symbols.includes("peek") && !sunShown) return [];
    return ["weather", ...(symbols.includes("peek") ? [] : ["cloudy"]), ...symbols.map(name => "w-" + name)];
  }

  // Everything a card shows that can change while the panel is open
  _coverView(c) {
    const live = (this._config.live_covers || {})[c.entity_id] || {};
    const state = this._hass?.states ? this._hass.states[c.entity_id] : null;
    const attrs = state?.attributes || {};
    const position = this._logicalPosition(c, attrs.current_position);
    const sun = this._hass?.states ? this._hass.states["sun.sun"] : null;
    const elevation = this._num(sun?.attributes?.elevation, null);
    const facade = c.facade_id ? ((this._config.live_facades || {})[c.facade_id] || {}) : {};
    const night = elevation !== null && elevation <= 0;
    const weatherId = (this._config.settings || {}).weather_entity;
    const weather = weatherId && this._hass?.states ? this._hass.states[weatherId]?.state : "";
    const sceneClass = ["cc-scene", night ? "night" : "day",
      !night && facade.sun_on_facade ? "facade-sun" : "",
      ...this._weatherClasses(weather, night || !!facade.sun_on_facade),
      state?.state === "opening" || state?.state === "closing" ? "moving" : ""].filter(Boolean).join(" ");

    const temp = this._coverTemp(c);
    const comfort = live.comfort_mode;
    const facadeSun = !night && facade.sun_on_facade
      ? ` <span class="live-icon-sun" title="${this._esc(this._t("facade_sun_active"))}">${this._sunIconSvg(12)}</span>` : "";

    let positionHtml = position === null ? "\u2013" : position + "%";
    const target = this._num(live.target_position, null);
    if (target !== null && position !== null && Math.abs(target - position) >= 1) {
      positionHtml += ` <span class="cc-target" title="${this._esc(this._t("cover_position_target_label"))}">\u2192 ${target}%</span>`;
    }

    return {
      position,
      positionHtml,
      sceneClass,
      status: c.status || "auto",
      statusHtml: this._coverStatusHtml(c, live),
      ruleHtml: c.auto_enabled === false ? `<div class="cc-note">${this._t("cover_auto_off")}</div>` : this._coverRuleHtml(live),
      facadeHtml: this._esc(this._getFacadeName(c.facade_id)) + facadeSun,
      temp: temp === null ? "\u2013" : temp.toFixed(1) + " \u00B0C" + (comfort ? " \u00B7 " + this._t("comfort_" + comfort) : ""),
      tempColor: comfort === "cooling" ? "var(--ca-info)" : comfort === "heating" ? "var(--ca-danger)" : "inherit",
      tempTitle: comfort ? this._t("comfort_" + comfort) : "",
      // 4 = CoverEntityFeature.SET_POSITION
      canMove: position !== null && state.state !== "unavailable" && ((attrs.supported_features ?? 4) & 4) !== 0,
    };
  }

  _coverStatusHtml(c, live) {
    const status = c.status || "auto";
    let html = `<span class="status-badge status-${this._esc(status)}">${this._esc(this._t("status_" + status) || status)}</span>`;
    if (status === "paused") {
      let detail = "";
      if (live.pause_next_event) {
        detail = this._t("pause_next_event");
        const until = live.forecast?.next_at;
        if (until) detail += " \u00B7 " + this._formatMoment(until);
      } else if (live.pause_until) {
        detail = this._formatPauseRemaining(live.pause_until);
      }
      if (detail) html += `<span class="pause-remaining">${this._esc(detail)}</span>`;
      html += `<button class="btn-icon resume-x" data-action="cover-resume" data-id="${this._esc(c.entity_id)}" title="${this._esc(this._t("cover_resume"))}">&#10005;</button>`;
    }
    if (live.hysteresis === "position" || live.hysteresis === "time") {
      const title = this._t(live.hysteresis === "position" ? "cover_hysteresis_position" : "cover_hysteresis_time");
      html += `<span class="status-badge status-paused hysteresis-badge" title="${this._esc(title)}">${live.hysteresis === "position" ? "&#8597;" : "&#9202;"}</span>`;
    }
    return html;
  }

  _coverRuleHtml(live) {
    const forecast = live.forecast || {};
    const link = (id, name) => (this._config.rules || {})[id]
      ? `<a class="rule-link" data-action="goto-rule" data-rule-id="${this._esc(id)}" title="${this._esc(this._t("cover_goto_rule"))}">${this._esc(name)}</a>`
      : this._esc(name);
    const row = (label, value) => `<div class="cc-rule-row"><span class="cc-rule-label">${this._t(label)}</span><span class="cc-rule-value">${value}</span></div>`;

    const currentId = live.rule_id || forecast.current_rule_id;
    const currentName = live.rule_name || forecast.current_rule_name;
    let html = row("cover_current_rule", currentId ? link(currentId, currentName) : this._esc(this._t("cover_no_rule")));

    if (forecast.next_rule_id) {
      html += row("cover_next_rule", `${link(forecast.next_rule_id, forecast.next_rule_name)} <span class="cc-when" title="${this._esc(this._t("forecast_hint"))}">${this._esc(this._formatMoment(forecast.next_at))}</span>`);
    }
    const waiting = forecast.waiting;
    if (waiting) {
      const conditions = waiting.conditions.map(cond => this._conditionSummary(cond)).join(", ");
      html += row(forecast.next_rule_id ? "cover_waiting_rule" : "cover_next_rule",
        `${link(waiting.rule_id, waiting.rule_name)} <span class="cc-when">${this._t("cover_waiting_when")} ${this._esc(conditions)}</span>`);
    }
    if (!forecast.next_rule_id && !waiting) html += row("cover_next_rule", "\u2013");
    if (forecast.calendar_missing) html += `<div class="cc-note">${this._t("forecast_calendar_missing")}</div>`;
    return html;
  }

  _conditionSummary(cond) {
    const p = cond.params || {};
    const label = this._t("cond_" + cond.type);
    const entityName = (id) => this._hass?.states?.[id]?.attributes?.friendly_name || id || "";
    switch (cond.type) {
      case "sun_on_facade": return p.facade ? `${label} (${this._getFacadeName(p.facade)})` : label;
      case "sun_elevation_above":
      case "sun_elevation_below": return `${label} ${p.elevation ?? p.value ?? 0}\u00B0`;
      case "temperature_above":
      case "temperature_below": return `${label} ${p.temperature ?? p.value ?? 0} \u00B0C`;
      case "temperature_comfort": return `${label}: ${this._t("comfort_" + (p.mode || "cooling"))}`;
      case "state_is": return `${entityName(p.entity_id || p.entity)} = ${p.state ?? ""}`;
      case "numeric_state": return `${entityName(p.entity_id || p.entity)} ${p.operator === "below" ? "<" : ">"} ${p.value ?? ""}`;
      case "weather_is": return `${label} ${[].concat(p.weather || p.states || []).join("/")}`;
      default: return label;
    }
  }

  // "20:30", "tomorrow 07:10" or "Fri 11 Dec 07:10"
  _formatMoment(ts) {
    const date = new Date(ts * 1000);
    const lang = this._lang();
    const time = date.toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    const today = new Date();
    const days = Math.round((new Date(date).setHours(0, 0, 0, 0) - today.setHours(0, 0, 0, 0)) / 86400000);
    if (days === 0) return time;
    if (days === 1) return this._t("forecast_tomorrow") + " " + time;
    return date.toLocaleDateString(lang, { weekday: "short", day: "numeric", month: "short" }) + " " + time;
  }

  // Preview while dragging; the cover only moves when the slider is released
  // Positions a cover slider can take: multiples of the resolution, always ending at 100.
  // The slider itself counts through this list, so 0 and 100 stay reachable with any value.
  _sliderSteps() {
    const step = Math.min(25, Math.max(1, Math.round(this._num(this._config?.settings?.slider_step, 1))));
    const values = [];
    for (let value = 0; value < 100; value += step) values.push(value);
    values.push(100);
    return values;
  }

  _sliderIndex(position) {
    const steps = this._sliderSteps();
    let best = 0;
    steps.forEach((value, i) => { if (Math.abs(value - position) < Math.abs(steps[best] - position)) best = i; });
    return best;
  }

  _sliderPosition(el) {
    return this._sliderSteps()[Number(el.value)] ?? 0;
  }

  // Filled part of the track, which the styles cannot read from the value
  _paintSlider(el) {
    el.style.setProperty("--fill", (Number(el.value) / Number(el.max) * 100) + "%");
  }

  _onCoverSliderInput(el) {
    const id = el.dataset.coverSlider;
    this._slidingCover = id;
    const value = this._sliderPosition(el);
    this._paintSlider(el);
    const shutter = this.shadowRoot.querySelector(`[data-live-scene="${id}"] .cc-shutter`);
    if (shutter) shutter.style.height = (100 - value) + "%";
    const label = this.shadowRoot.querySelector(`[data-live-position="${id}"]`);
    if (label) { label.textContent = value + "%"; label._html = null; }
  }

  async _onCoverSliderChange(el) {
    const id = el.dataset.coverSlider;
    const cover = (this._config.covers || {})[id];
    this._slidingCover = null;
    if (!cover) return;
    const value = this._sliderPosition(el);
    try {
      await this._hass.callService("cover", "set_cover_position", { entity_id: id, position: cover.inverted ? 100 - value : value });
    } catch (e) {
      console.error(e);
      this._updateLiveCells();
    }
  }

  /* ---------- Slide-out for cover editing ---------- */
  _renderSlideOut() {
    const open = this._slideOpen && this._selectedCover;
    const saved = open ? (this._config.covers || {})[this._selectedCover] : null;
    const cover = saved ? { ...saved, ...this._coverDraft } : null;

    let html = `<div class="slide-overlay${open ? " open" : ""}" data-action="close-slide" aria-hidden="true"></div>`;
    html += `<div class="slide-panel${open ? " open" : ""}"${cover ? ` role="dialog" aria-modal="true" aria-label="${this._esc(cover.name)}" data-cover="${this._esc(cover.entity_id)}"` : ' aria-hidden="true"'}>`;

    if (cover) {
      html += `<div class="slide-header">
        <h2>${this._esc(cover.name)}</h2>
        <button class="btn-icon" data-action="close-slide" title="${this._t("close")}">&#10005;</button>
      </div>`;
      html += '<div class="slide-body">';

      // Section: Base
      html += this._renderSection("base", this._t("cover_section_base"), () => {
        let s = '';
        // Auto enabled
        s += this._renderToggle("cover_auto_enabled", cover.auto_enabled, "cover-toggle", cover.entity_id, "auto_enabled");
        // Facade
        s += this._renderFacadeDropdown(cover);
        s += this._hint("cover_facade_hint");
        // Pause duration
        const globalPause = this._config.settings?.pause_duration ?? 10;
        const coverPause = this._num(cover.pause_duration);
        s += `<div class="form-group">
          <label>${this._t("cover_pause_duration")}</label>
          <input type="number" min="0" max="480" value="${coverPause}" placeholder="${globalPause}" data-action="cover-input" data-id="${this._esc(cover.entity_id)}" data-field="pause_duration">
          ${this._hint("cover_pause_duration_hint")}
        </div>`;
        return s;
      });

      // Section: Sensors
      html += this._renderSection("sensors", this._t("cover_section_sensors"), () => {
        let s = '';
        s += `<div class="form-group">
          <label>${this._t("cover_indoor_temp")}</label>
          ${this._renderCoverEntitySelect("indoor_temp_sensor", cover.indoor_temp_sensor, cover.entity_id, "sensor", "temperature")}
          ${this._hint("cover_indoor_temp_hint")}
        </div>`;
        const globalMin = this._config.settings?.comfort_temp_min ?? 22;
        const globalMax = this._config.settings?.comfort_temp_max ?? 24;
        s += '<div class="form-row">';
        s += `<div class="form-group">
          <label>${this._t("cover_comfort_min")}</label>
          <input type="number" step="0.5" value="${this._num(cover.comfort_temp_min, "")}" placeholder="${globalMin}" data-action="cover-input" data-id="${this._esc(cover.entity_id)}" data-field="comfort_temp_min">
        </div>`;
        s += `<div class="form-group">
          <label>${this._t("cover_comfort_max")}</label>
          <input type="number" step="0.5" value="${this._num(cover.comfort_temp_max, "")}" placeholder="${globalMax}" data-action="cover-input" data-id="${this._esc(cover.entity_id)}" data-field="comfort_temp_max">
        </div>`;
        s += '</div>';
        s += this._hint("cover_comfort_hint");
        const preemptiveOn = cover.preemptive_shading !== false;
        s += this._renderToggle("cover_preemptive_shading", preemptiveOn, "cover-toggle", cover.entity_id, "preemptive_shading");
        s += this._hint("cover_preemptive_shading_hint");
        s += `<div class="form-group">
          <label>${this._t("cover_lock_sensor")}</label>
          ${this._renderCoverEntitySelect("lock_sensor", cover.lock_sensor, cover.entity_id, "binary_sensor", null)}
          ${this._hint("cover_lock_sensor_hint")}
        </div>`;
        const globalLockPos = this._config.settings?.lock_position ?? 100;
        s += `<div class="form-group">
          <label>${this._t("cover_lock_position")}</label>
          <input type="number" min="0" max="100" value="${this._num(cover.lock_position, "")}" placeholder="${globalLockPos}" data-action="cover-input" data-id="${this._esc(cover.entity_id)}" data-field="lock_position">
          ${this._hint("cover_lock_position_hint")}
        </div>`;
        s += `<div class="form-group">
          <label>${this._t("cover_vent_sensor")}</label>
          ${this._renderCoverEntitySelect("vent_sensor", cover.vent_sensor, cover.entity_id, "binary_sensor", null)}
          ${this._hint("cover_vent_sensor_hint")}
        </div>`;
        const globalVentPos = this._config.settings?.vent_position ?? 30;
        s += `<div class="form-group">
          <label>${this._t("cover_vent_position")}</label>
          <input type="number" min="0" max="100" value="${this._num(cover.vent_position, "")}" placeholder="${globalVentPos}" data-action="cover-input" data-id="${this._esc(cover.entity_id)}" data-field="vent_position">
          ${this._hint("cover_vent_position_hint")}
        </div>`;
        return s;
      });

      // Section: Advanced
      html += this._renderSection("advanced", this._t("cover_section_advanced"), () => {
        let s = '';
        s += this._renderToggle("cover_inverted", cover.inverted, "cover-toggle", cover.entity_id, "inverted");
        s += this._hint("cover_inverted_hint");
        const globalMinChange = this._config.settings?.min_position_change ?? 5;
        s += `<div class="form-group">
          <label>${this._t("cover_min_pos_change")}</label>
          <input type="number" min="1" max="50" value="${this._num(cover.min_position_change, "")}" placeholder="${globalMinChange}" data-action="cover-input" data-id="${this._esc(cover.entity_id)}" data-field="min_position_change">
          ${this._hint("cover_min_pos_change_hint")}
        </div>`;
        const globalMinTime = this._config.settings?.min_time_between_changes ?? 300;
        s += `<div class="form-group">
          <label>${this._t("cover_min_time")}</label>
          <input type="number" min="60" max="3600" value="${this._num(cover.min_time_between_changes, "")}" placeholder="${globalMinTime}" data-action="cover-input" data-id="${this._esc(cover.entity_id)}" data-field="min_time_between_changes">
          ${this._hint("cover_min_time_hint")}
        </div>`;
        return s;
      });

      // Section: Tilt (only if supports_tilt)
      if (cover.supports_tilt) {
        html += this._renderSection("tilt", this._t("cover_section_tilt"), () => {
          let s = '';
          s += this._renderToggle("cover_inverted_tilt", cover.inverted_tilt, "cover-toggle", cover.entity_id, "inverted_tilt");
          s += `<div class="form-group">
            <label>${this._t("cover_lock_tilt")}</label>
            <input type="number" min="0" max="100" value="${this._num(cover.lock_tilt_position, "")}" placeholder="${this._t("none")}" data-action="cover-input" data-id="${this._esc(cover.entity_id)}" data-field="lock_tilt_position">
          </div>`;
          s += `<div class="form-group">
            <label>${this._t("cover_vent_tilt")}</label>
            <input type="number" min="0" max="100" value="${this._num(cover.vent_tilt_position, "")}" placeholder="${this._t("none")}" data-action="cover-input" data-id="${this._esc(cover.entity_id)}" data-field="vent_tilt_position">
          </div>`;
          return s;
        });
      }

      html += `<div class="slide-delete-wrap">
        <button class="btn ${this._coverRemovePending ? "btn-secondary" : "btn-danger"}" data-action="cover-delete">${this._t(this._coverRemovePending ? "cover_keep" : "cover_remove")}</button>
        ${this._coverRemovePending ? `<p class="slide-remove-note">${this._t("cover_remove_pending")}</p>` : ""}
      </div>`;
      html += '</div>'; // slide-body
      html += this._renderSlideFooter();
    }

    html += '</div>'; // slide-panel
    return html;
  }

  _renderSection(id, title, contentFn) {
    const expanded = this._expandedSections[id];
    const arrowClass = expanded ? "arrow expanded" : "arrow";
    const iconMap = { base: "info", sensors: "gauge", advanced: "sliders", tilt: "move_vertical" };
    const iconName = iconMap[id];
    const icon = iconName ? `<span class="section-icon">${this._lucideIcon(iconName, 16)}</span>` : "";
    return `<div class="section">
      <div class="section-header" data-action="toggle-section" data-section="${id}">
        ${icon}<span class="section-title">${this._esc(title)}</span>
        <span class="${arrowClass}">&#9654;</span>
      </div>
      <div class="section-body${expanded ? " expanded" : ""}">
        ${contentFn()}
      </div>
    </div>`;
  }

  _renderToggle(labelKey, checked, action, id, field) {
    return `<div class="toggle-row">
      <span>${this._t(labelKey)}</span>
      <label class="toggle">
        <input type="checkbox" ${checked ? "checked" : ""} data-action="${action}" data-id="${this._esc(id)}" data-field="${field}">
        <span class="toggle-slider"></span>
      </label>
    </div>`;
  }

  _renderFacadeDropdown(cover) {
    const facades = this._config.facades || {};
    let html = `<div class="form-group"><label>${this._t("cover_facade")}</label><select data-action="cover-select" data-id="${this._esc(cover.entity_id)}" data-field="facade_id">`;
    html += `<option value="">${this._t("none")}</option>`;
    for (const f of Object.values(facades)) {
      const sel = cover.facade_id === f.id ? " selected" : "";
      html += `<option value="${this._esc(f.id)}"${sel}>${this._esc(f.name)}</option>`;
    }
    html += '</select></div>';
    return html;
  }

  /* ============================================================
   * TAB: Facades
   * ============================================================ */
  _renderFacades() {
    const facades = this._config.facades || {};
    const entries = Object.values(facades).sort((a, b) => (a.azimuth_start ?? 0) - (b.azimuth_start ?? 0));

    let html = '<div class="card-grid">';

    for (const f of entries) {
      if (this._editingFacade === f.id) {
        html += this._renderFacadeEditForm(f);
      } else {
        html += this._renderFacadeCard(f);
      }
    }

    // Add button or form
    if (this._addingFacade) {
      html += this._renderFacadeAddForm();
    } else {
      html += `<button class="add-card" data-action="facade-add-start">+ ${this._t("facade_add")}</button>`;
    }

    html += '</div>';
    return html;
  }

  _renderFacadeCard(f) {
    const covers = this._getFacadeCovers(f.id);
    const { facing, width } = this._facadeBearings(this._num(f.azimuth_start, 0), this._num(f.azimuth_end, 0));
    const liveFacade = (this._config.live_facades || {})[f.id] || {};
    const sunOn = liveFacade.sun_on_facade;
    const sunBadge = sunOn
      ? '<span class="live-icon-sun" title="' + this._esc(this._t("facade_sun_active")) + '">' + this._sunIconSvg(14) + '</span>'
      : '';
    let html = `<div class="card">
      <div class="card-header">
        <span>${this._esc(f.name)}${sunBadge}</span>
        <span class="facade-dir-label">${f.side ? this._esc(this._sideName(f.side)) + " &middot; " : ""}${facing}&#176;</span>
      </div>
      <div class="card-body">
        <div class="facade-meta-row">
          <span>${this._t("facade_facing")}: ${facing}&#176;</span>
          <span>${this._t("facade_width")}: ${width}&#176; (${f.azimuth_start}&#176; &ndash; ${f.azimuth_end}&#176;)</span>
        </div>
        <div class="facade-covers-intro">
          ${this._t("facade_min_elevation")}: ${f.min_elevation}&#176;
        </div>
        <div class="facade-covers-list-wrap">
          <div class="facade-covers-label">${this._t("facade_covers")}</div>
          <div class="chip-group">`;
    if (covers.length === 0) {
      html += `<span class="facade-no-covers">${this._t("facade_no_covers")}</span>`;
    } else {
      for (const c of covers) {
        html += `<span class="chip">${this._esc(c.name)}</span>`;
      }
    }
    html += `</div>
        </div>
        <div class="facade-actions">
          <button class="btn btn-secondary btn-sm" data-action="facade-edit" data-id="${this._esc(f.id)}">${this._t("edit")}</button>
          <button class="btn btn-danger btn-sm" data-action="facade-delete" data-id="${this._esc(f.id)}">${this._t("delete")}</button>
        </div>
      </div>
    </div>`;
    return html;
  }

  _mod360(value) {
    return ((value % 360) + 360) % 360;
  }

  // Name of a side of the house: the one given in Settings > House, else its default
  _sideName(side) {
    const given = this._config?.settings?.house_sides?.[side]?.name;
    return given || this._t(SIDE_NAME_KEYS[side]);
  }

  // Start and end of a side of the house with the house as saved
  _sideEdges(side) {
    const settings = this._config?.settings || {};
    const rotation = this._num(settings.house_rotation, 0);
    const width = this._num(settings.house_sides?.[side]?.width, 90);
    return this._facadeEdges(rotation + 180 + SIDE_OFFSETS[side], width);
  }

  // The stored start and end as a bearing and a width
  _facadeBearings(start, end) {
    const width = Math.round(this._mod360(end - start) * 10) / 10;
    return { facing: Math.round(this._mod360(start + width / 2) * 10) / 10, width };
  }

  // A bearing and a width as the stored start and end
  _facadeEdges(facing, width) {
    const round = value => Math.round(this._mod360(value) * 10) / 10;
    return { start: round(facing - width / 2), end: round(facing + width / 2) };
  }

  // Fields shared by the add and edit forms: a side of the house, which the
  // facade follows, or its own orientation. Start and end stay the saved
  // values, bearing and width are another way to type them.
  _facadeFieldsHtml(f) {
    const side = HOUSE_SIDES.includes(f.side) ? f.side : "";
    let start = this._num(f.azimuth_start, null);
    let end = this._num(f.azimuth_end, null);
    if (side) {
      ({ start, end } = this._sideEdges(side));
    } else if (start === null || end === null) {
      ({ start, end } = this._sideEdges("living"));
    }
    const { facing, width } = this._facadeBearings(start, end);
    const options = HOUSE_SIDES.map(s => {
      const bearing = this._facadeBearings(...Object.values(this._sideEdges(s))).facing;
      return `<option value="${s}"${s === side ? " selected" : ""}>${this._esc(this._sideName(s))} \u00B7 ${bearing}\u00B0</option>`;
    }).join("");
    const radio = `facade-mode-${this._esc(f.id || "new")}`;
    return `<div class="facade-fields" data-facade-mode="${side ? "side" : "custom"}">
      <div class="form-group">
        <div class="facade-mode" role="radiogroup">
          <label class="facade-mode-opt"><input type="radio" name="${radio}" value="side" data-facade-field="mode"${side ? " checked" : ""}><span>${this._t("facade_mode_side")}</span></label>
          <label class="facade-mode-opt"><input type="radio" name="${radio}" value="custom" data-facade-field="mode"${side ? "" : " checked"}><span>${this._t("facade_mode_custom")}</span></label>
        </div>
        <div class="facade-mode-note facade-side-only">${this._t("facade_mode_side_note")}</div>
        <div class="facade-mode-note facade-custom-only">${this._t("facade_mode_custom_note")}</div>
      </div>
      <div class="form-group facade-side-only">
        <label>${this._t("facade_direction")}</label>
        <select data-facade-field="side">${options}</select>
        ${this._hint("facade_direction_hint")}
      </div>
      <div class="form-row facade-custom-only">
        <div class="form-group">
          <label>${this._t("facade_facing")}</label>
          <input type="number" min="0" max="360" step="0.5" value="${facing}" data-facade-field="facing">
        </div>
        <div class="form-group">
          <label>${this._t("facade_width")}</label>
          <input type="number" min="1" max="359" step="1" value="${width}" data-facade-field="width">
          ${this._hint("facade_width_hint")}
        </div>
      </div>
      <div class="form-group">
        <label>${this._t("facade_min_elevation")}</label>
        <input type="number" min="0" max="90" step="0.5" value="${this._num(f.min_elevation, 0)}" data-facade-field="min_elevation">
        ${this._hint("facade_min_elevation_hint")}
      </div>
      <div class="facade-preview">
        <div class="facade-preview-svg">${this._renderFacadeMiniCompass(start, end, f.id)}</div>
        <div class="facade-summary" data-facade-summary><span data-facade-range>${this._esc(this._facadeRangeText(start, end))}</span> <span data-facade-sun></span></div>
      </div>
      <details class="facade-advanced facade-custom-only">
        <summary>${this._t("facade_advanced")}</summary>
        <div class="form-row">
          <div class="form-group">
            <label>${this._t("facade_azimuth_start")}</label>
            <input type="number" min="0" max="360" step="0.1" value="${start}" data-facade-field="azimuth_start">
          </div>
          <div class="form-group">
            <label>${this._t("facade_azimuth_end")}</label>
            <input type="number" min="0" max="360" step="0.1" value="${end}" data-facade-field="azimuth_end">
          </div>
        </div>
        ${this._hint("facade_azimuth_hint")}
      </details>
    </div>`;
  }

  _facadeRangeText(start, end) {
    if (!Number.isFinite(start) || !Number.isFinite(end)) return "";
    const { width } = this._facadeBearings(start, end);
    return this._t("facade_range_text").replace("{start}", start).replace("{end}", end).replace("{width}", width);
  }

  // Small compass of the form: the house with its living area, the facades
  // already saved in grey and this one in the accent colour
  _renderFacadeMiniCompass(start, end, ownId) {
    const c = 80, r = 56, hr = 13;
    const rot = this._num(this._config?.settings?.house_rotation, 0);
    const point = (angle, radius) => [c + radius * Math.cos((angle - 90) * Math.PI / 180), c + radius * Math.sin((angle - 90) * Math.PI / 180)];
    const arc = (a0, a1) => {
      const [x1, y1] = point(a0, r);
      const [x2, y2] = point(a1, r);
      return `M${x1},${y1} A${r},${r} 0 ${this._mod360(a1 - a0) > 180 ? 1 : 0},1 ${x2},${y2}`;
    };
    const others = Object.values(this._config?.facades || {}).filter(f => f.id !== ownId)
      .map(f => `<path d="${arc(f.azimuth_start, f.azimuth_end)}" fill="none" stroke="var(--secondary-text-color)" stroke-width="3" stroke-linecap="round" opacity="0.35"/>`).join("");
    const own = Number.isFinite(start) && Number.isFinite(end)
      ? `<path d="${arc(start, end)}" fill="none" stroke="var(--primary-color)" stroke-width="10" stroke-linecap="round" opacity="0.2"/>
         <path d="${arc(start, end)}" fill="none" stroke="var(--primary-color)" stroke-width="4" stroke-linecap="round"/>` : "";
    const letters = [["N", 0, "var(--primary-color)"], ["E", 90, "var(--secondary-text-color)"], ["S", 180, "var(--secondary-text-color)"], ["W", 270, "var(--secondary-text-color)"]]
      .map(([t, a, col]) => { const [x, y] = point(a, r + 13); return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="10" font-weight="700" fill="${col}">${t}</text>`; }).join("");
    const sunState = this._hass?.states["sun.sun"];
    const sunAz = sunState ? parseFloat(sunState.attributes.azimuth) : NaN;
    const sunEl = sunState ? parseFloat(sunState.attributes.elevation) : NaN;
    let sun = "";
    if (Number.isFinite(sunAz) && sunEl > 0) {
      const [sx, sy] = point(sunAz, r - 17);
      sun = `<circle cx="${sx}" cy="${sy}" r="5" fill="var(--ca-sun)"/>`;
    }
    return `<svg class="facade-mini-compass" width="160" height="160" viewBox="0 0 160 160" aria-hidden="true">
      <circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="var(--divider-color)" stroke-width="1"/>
      ${others}${own}${letters}
      <g transform="rotate(${rot}, ${c}, ${c})">
        <rect x="${c - hr}" y="${c - hr}" width="${hr * 2}" height="${hr * 2}" rx="3" fill="var(--primary-background-color, #1c1c1c)" stroke="var(--primary-color)" stroke-width="1.2"/>
        <line x1="${c - hr + 5}" y1="${c + hr}" x2="${c + hr - 5}" y2="${c + hr}" stroke="var(--primary-color)" stroke-width="2.5" stroke-linecap="round"/>
      </g>
      ${sun}
    </svg>`;
  }

  // Typing in the form: bearing and width follow start and end and back,
  // then the drawing and the text under it are redone
  _onFacadeFieldInput(el) {
    const form = el.closest(".inline-form");
    if (!form) return;
    let field = el.dataset.facadeField;
    if (!["mode", "side", "facing", "width", "azimuth_start", "azimuth_end", "min_elevation"].includes(field)) return;
    const input = key => form.querySelector(`[data-facade-field="${key}"]`);
    if (field === "mode") {
      const wrap = el.closest(".facade-fields");
      if (wrap) wrap.dataset.facadeMode = el.value;
      if (el.value !== "side") {
        this._refreshFacadeForm(form);
        return;
      }
      field = "side";
    }
    if (field === "side") {
      const edges = this._sideEdges(input("side").value || "living");
      input("azimuth_start").value = edges.start;
      input("azimuth_end").value = edges.end;
      const bearings = this._facadeBearings(edges.start, edges.end);
      input("facing").value = bearings.facing;
      input("width").value = bearings.width;
    } else if (field === "facing" || field === "width") {
      const facing = parseFloat(input("facing").value);
      const width = parseFloat(input("width").value);
      if (Number.isFinite(facing) && Number.isFinite(width)) {
        const edges = this._facadeEdges(facing, width);
        input("azimuth_start").value = edges.start;
        input("azimuth_end").value = edges.end;
      }
    } else if (field !== "min_elevation") {
      const start = parseFloat(input("azimuth_start").value);
      const end = parseFloat(input("azimuth_end").value);
      if (Number.isFinite(start) && Number.isFinite(end)) {
        const bearings = this._facadeBearings(start, end);
        input("facing").value = bearings.facing;
        input("width").value = bearings.width;
      }
    }
    this._refreshFacadeForm(form);
  }

  _refreshFacadeForm(form) {
    const number = key => parseFloat(form.querySelector(`[data-facade-field="${key}"]`)?.value);
    const start = number("azimuth_start");
    const end = number("azimuth_end");
    const box = form.querySelector(".facade-preview-svg");
    if (box) box.innerHTML = this._renderFacadeMiniCompass(start, end, form.dataset.facadeId || "");
    const range = form.querySelector("[data-facade-range]");
    if (range) range.textContent = this._facadeRangeText(start, end);
    const sun = form.querySelector("[data-facade-sun]");
    if (sun) sun.textContent = "";
    clearTimeout(this._facadePreviewTimer);
    this._facadePreviewTimer = setTimeout(() => {
      this._facadePreviewTimer = null;
      this._loadFacadeSun(form);
    }, 400);
  }

  // When the sun reaches the facade today, from the server (sun path of the location)
  async _loadFacadeSun(form) {
    const sun = form.querySelector("[data-facade-sun]");
    if (!sun || !form.isConnected) return;
    const number = key => parseFloat(form.querySelector(`[data-facade-field="${key}"]`)?.value);
    const start = number("azimuth_start");
    const end = number("azimuth_end");
    if (!Number.isFinite(start) || !Number.isFinite(end)) return;
    const elevation = number("min_elevation");
    const token = (this._facadePreviewToken = (this._facadePreviewToken || 0) + 1);
    let result;
    try {
      result = await this._ws("shutter_matic/facade/preview", {
        azimuth_start: start, azimuth_end: end, min_elevation: Number.isFinite(elevation) ? Math.min(90, Math.max(0, elevation)) : 0,
      });
    } catch (e) { return; }
    if (token !== this._facadePreviewToken || !form.isConnected) return;
    sun.textContent = result && result.entry && result.exit
      ? this._t("facade_sun_today").replace("{entry}", result.entry).replace("{exit}", result.exit)
      : this._t("facade_sun_never");
  }

  // After a render: a form that is open and still has no sun text asks for it
  _queueFacadePreview() {
    const sun = this.shadowRoot?.querySelector(".inline-form [data-facade-sun]");
    if (sun && !sun.textContent && !this._facadePreviewTimer) {
      this._loadFacadeSun(sun.closest(".inline-form"));
    }
  }

  _renderFacadeEditForm(f) {
    const covers = this._config.covers || {};
    let html = `<div class="inline-form" data-facade-id="${this._esc(f.id)}">
      <div class="form-group">
        <label>${this._t("name")}</label>
        <input type="text" value="${this._esc(f.name)}" data-facade-field="name">
      </div>
      ${this._facadeFieldsHtml(f)}
      <div class="form-group">
        <label>${this._t("facade_covers")}</label>
        <div class="multi-select">`;
    for (const c of Object.values(covers)) {
      const assignedHere = (f.cover_ids || []).includes(c.entity_id);
      const otherFacade = !assignedHere && c.facade_id && c.facade_id !== f.id ? this._getFacadeName(c.facade_id) : null;
      const sel = assignedHere ? " selected" : "";
      const label = otherFacade ? `${this._esc(c.name)} [${this._esc(otherFacade)}]` : this._esc(c.name);
      html += `<button class="ms-item${sel}" data-action="facade-cover-toggle" data-cover="${this._esc(c.entity_id)}">${label}</button>`;
    }
    html += `</div></div>
      <div class="form-actions">
        <button class="btn btn-secondary" data-action="facade-edit-cancel">${this._t("cancel")}</button>
        <button class="btn btn-primary" data-action="facade-edit-save" data-id="${this._esc(f.id)}">${this._t("save")}</button>
      </div>
    </div>`;
    return html;
  }

  _renderFacadeAddForm() {
    const covers = this._config.covers || {};
    let html = `<div class="inline-form">
      <div class="form-group">
        <label>${this._t("name")}</label>
        <input type="text" value="" data-facade-field="name" placeholder="${this._t("name")}">
      </div>
      ${this._facadeFieldsHtml({ side: "living", min_elevation: 0 })}
      <div class="form-group">
        <label>${this._t("facade_covers")}</label>
        <div class="multi-select">`;
    for (const c of Object.values(covers)) {
      const otherFacade = c.facade_id ? this._getFacadeName(c.facade_id) : null;
      const label = otherFacade ? `${this._esc(c.name)} [${this._esc(otherFacade)}]` : this._esc(c.name);
      html += `<button class="ms-item" data-action="facade-cover-toggle" data-cover="${this._esc(c.entity_id)}">${label}</button>`;
    }
    html += `</div></div>
      <div class="form-actions">
        <button class="btn btn-secondary" data-action="facade-add-cancel">${this._t("cancel")}</button>
        <button class="btn btn-primary" data-action="facade-add-save">${this._t("add")}</button>
      </div>
    </div>`;
    return html;
  }

  /* ============================================================
   * TAB: Rules
   * ============================================================ */
  // When the conditions of a rule next start to match
  _ruleNextHtml(rule) {
    const info = (this._config.live_rules || {})[rule.id];
    if (!rule.enabled || !info) return "";
    if (info.scenario_off) return this._esc(this._t("rule_next_scenario_off"));
    const waiting = info.waiting || [];
    const conditions = waiting.map(c => this._conditionSummary(c)).join(", ");
    const when = info.next_at ? this._formatMoment(info.next_at) : "";
    const parts = [];
    if (info.active) parts.push(`<span class="rule-next-active">${this._t("rule_next_active")}</span>`);
    let next = "";
    if (rule.condition_operator === "or") {
      next = [when, !info.active && conditions ? `${this._t("cover_waiting_when")} ${this._esc(conditions)}` : ""].filter(Boolean).join(` ${this._t("rule_next_or")} `);
    } else if (conditions) {
      next = `${this._esc(when)} ${this._t(when ? "rule_next_if" : "cover_waiting_when")} ${this._esc(conditions)}`.trim();
    } else {
      next = this._esc(when);
    }
    if (next) parts.push(`${this._t("rule_next_event")}: <strong>${next}</strong>`);
    else if (!info.active) parts.push(`${this._t("rule_next_event")}: \u2013`);
    if (info.calendar_missing) parts.push(`<em>${this._t("forecast_calendar_missing")}</em>`);
    return parts.join(" \u00B7 ");
  }

  _updateRuleNext() {
    const root = this.shadowRoot;
    if (!root) return;
    for (const rule of Object.values(this._config.rules || {})) {
      const el = root.querySelector(`[data-rule-next="${rule.id}"]`);
      if (el) el.innerHTML = this._ruleNextHtml(rule);
    }
  }

  _isLiveTab() {
    return this._activeTab === "covers" || this._activeTab === "rules";
  }

  _renderRules() {
    const rules = this._config.rules || {};
    const sorted = Object.values(rules).sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
    if (this._ruleDraft && this._ruleDraft.id !== this._expandedRule) this._ruleDraft = null;

    let html = `<div class="rule-reorder-hint">${this._t("rule_reorder_hint")}</div>`;

    if (sorted.length === 0 && this._expandedRule !== NEW_RULE_ID) {
      html += `<div class="empty-state">${this._t("none")}</div>`;
    }

    const activeRules = this._config.active_rules || {};

    for (let idx = 0; idx < sorted.length; idx++) {
      const r = sorted[idx];
      const isExpanded = this._expandedRule === r.id;
      const dragging = this._dragRuleId === r.id ? " dragging" : "";
      const dragOver = this._dragOverId === r.id ? " drag-over" : "";
      const matchedCovers = activeRules[r.id] || [];
      const isActive = matchedCovers.length > 0;

      const activeClass = isActive ? " rule-active" : "";
      html += `<div class="rule-block${isExpanded ? " expanded" : ""}">`;
      html += `<div class="rule-row${activeClass}${dragging}${dragOver}" draggable="true" data-rule-id="${this._esc(r.id)}" data-action="rule-drag">`;
      html += `<span class="drag-handle" title="${this._esc(this._t("rule_drag_handle"))}">&#9783;</span>`;
      html += `<div class="rule-info" data-action="rule-expand" data-id="${this._esc(r.id)}">`;
      html += `<div class="rule-name">`;
      html += `<span class="rule-active-dot ${isActive ? "active" : ""}" title="${isActive ? this._t("rule_active_for") + " " + matchedCovers.length + " " + this._t("rule_covers_count") : this._t("rule_inactive")}"></span>`;
      html += `${this._esc(r.name)}</div>`;
      html += '<div class="rule-meta">';
      html += `<span class="priority-badge">#${idx + 1}</span>`;
      html += `<span>${this._t(r.condition_operator === "or" ? "rule_operator_or_short" : "rule_operator_and_short")}</span>`;
      html += `<span class="rule-target">${this._t("rule_target_pos")}:${this._posBar(r.target_position, "compact")}</span>`;
      if (r.target_tilt_position != null) {
        html += `<span class="rule-target">${this._t("rule_target_tilt")}:${this._posBar(r.target_tilt_position, "compact")}</span>`;
      }
      const ownCount = Object.keys(r.cover_positions || {}).length;
      if (ownCount) {
        html += `<span>${ownCount} ${this._t("rule_cover_positions_count")}</span>`;
      }
      html += '</div>';
      html += `<div class="rule-next" data-rule-next="${this._esc(r.id)}">${this._ruleNextHtml(r)}</div>`;
      // Condition chips
      if (r.conditions && r.conditions.length > 0) {
        html += '<div class="chip-group mt-6">';
        for (const c of r.conditions) {
          const lasts = this._isSunAfter(c) && this._num(c.params?.duration, 0) > 0 ? ` \u00B7 ${this._num(c.params.duration)} min` : "";
          html += `<span class="chip">${this._t("cond_" + c.type)}${lasts}</span>`;
        }
        html += '</div>';
      }
      html += '</div>'; // rule-info

      // Enable toggle, with "run now" underneath
      html += `<div class="rule-switch"><label class="toggle">
        <input type="checkbox" ${r.enabled ? "checked" : ""} data-action="rule-toggle-enabled" data-id="${this._esc(r.id)}">
        <span class="toggle-slider"></span>
      </label>
      <button class="rule-play" data-action="rule-run" data-id="${this._esc(r.id)}" title="${this._t("rule_run")}" aria-label="${this._t("rule_run")}">${this._lucideIcon("play", 14)}</button></div>`;
      const mode = SHORTCUT_MODES.includes(r.shortcut) ? r.shortcut : "none";
      html += `<div class="rule-shortcut"><select class="rule-shortcut-select" data-mode="${mode}" data-action="rule-shortcut-select" data-id="${this._esc(r.id)}" aria-label="${this._t("rule_shortcut")}">
        ${SHORTCUT_MODES.map(m => `<option value="${m}"${m === mode ? " selected" : ""}>${this._t("rule_shortcut_" + (m === "none" ? "none" : m === "with_conditions" ? "with" : "without"))}</option>`).join("")}
      </select><span class="rule-shortcut-label">${this._t("rule_shortcut")}</span></div>`;

      html += '<div class="rule-actions">';
      html += `<button class="btn-icon" data-action="rule-duplicate" data-id="${this._esc(r.id)}" title="${this._t("rule_duplicate")}" aria-label="${this._t("rule_duplicate")}">${this._lucideIcon("copy", 16)}</button>`;
      html += `<button class="btn-icon" data-action="rule-delete" data-id="${this._esc(r.id)}" title="${this._t("delete")}" aria-label="${this._t("delete")}">${this._lucideIcon("trash", 16)}</button>`;
      html += '</div>';
      html += '</div>'; // rule-row

      // Expanded editor
      html += `<div class="rule-editor${isExpanded ? " expanded" : ""}">`;
      if (isExpanded) {
        html += this._renderRuleEditor(this._editableRule(r.id));
      }
      html += '</div></div>';
    }

    // Add rule button, or the editor of the rule being written
    if (this._expandedRule === NEW_RULE_ID && this._ruleDraft) {
      html += `<div class="rule-block expanded mt-16">
        <div class="rule-row">
          <div class="rule-info"><div class="rule-name">${this._t("rule_new")}</div></div>
          <div class="rule-switch"><label class="toggle">
            <input type="checkbox" ${this._ruleDraft.enabled ? "checked" : ""} data-action="rule-new-enabled" aria-label="${this._t("enabled")}">
            <span class="toggle-slider"></span>
          </label><span class="rule-shortcut-label">${this._t("enabled")}</span></div>
          <button class="btn btn-secondary btn-sm" data-action="rule-add-cancel">${this._t("cancel")}</button>
        </div>
        <div class="rule-editor expanded">${this._renderRuleEditor(this._ruleDraft)}</div>
      </div>`;
    } else {
      html += `<button class="btn btn-primary mt-16" data-action="rule-add-start">+ ${this._t("rule_add")}</button>`;
    }

    return html;
  }

  _renderRuleEditor(rule) {
    const facades = this._config.facades || {};
    const covers = this._config.covers || {};

    let html = '';

    // Name
    html += `<div class="form-group">
      <label>${this._t("name")}</label>
      <input type="text" value="${this._esc(rule.name)}" placeholder="${this._t("name")}" data-action="rule-field" data-id="${this._esc(rule.id)}" data-field="name">
    </div>`;

    // Target position + tilt
    html += '<div class="form-row">';
    html += `<div class="form-group">
      <label>${this._t("rule_target_pos")}</label>
      <input type="number" min="0" max="100" value="${this._num(rule.target_position)}" data-action="rule-field" data-id="${this._esc(rule.id)}" data-field="target_position">
      ${this._hint("rule_target_pos_hint")}
    </div>`;
    html += `<div class="form-group">
      <label>${this._t("rule_target_tilt")}</label>
      <input type="number" min="0" max="100" value="${this._num(rule.target_tilt_position, "")}" placeholder="${this._t("none")}" data-action="rule-field" data-id="${this._esc(rule.id)}" data-field="target_tilt_position">
    </div>`;
    html += '</div>';

    // Facades multi-select
    html += `<div class="form-group">
      <label>${this._t("rule_facades")}</label>
      <div class="multi-select">`;
    for (const f of Object.values(facades)) {
      const sel = (rule.facade_ids || []).includes(f.id) ? " selected" : "";
      html += `<button class="ms-item${sel}" data-action="rule-facade-toggle" data-rule="${this._esc(rule.id)}" data-facade="${this._esc(f.id)}">${this._esc(f.name)}</button>`;
    }
    html += '</div></div>';

    // Covers multi-select
    html += `<div class="form-group">
      <label>${this._t("rule_covers")}</label>
      <div class="multi-select">`;
    for (const c of Object.values(covers)) {
      const sel = (rule.cover_ids || []).includes(c.entity_id) ? " selected" : "";
      html += `<button class="ms-item${sel}" data-action="rule-cover-toggle" data-rule="${this._esc(rule.id)}" data-cover="${this._esc(c.entity_id)}">${this._esc(c.name)}</button>`;
    }
    html += '</div></div>';
    html += this._hint("rule_assignment_hint");

    html += this._renderRuleCoverPositions(rule);

    // Conditions
    html += `<div class="rule-conditions-head">
      <div class="rule-conditions-label">${this._t("rule_conditions")}</div>
      <div class="op-switch" role="group" aria-label="${this._t("rule_operator")}">`;
    const current = rule.condition_operator === "or" ? "or" : "and";
    for (const op of ["and", "or"]) {
      html += `<button type="button" class="op-btn${op === current ? " selected" : ""}" data-action="rule-operator" data-rule="${this._esc(rule.id)}" data-op="${op}" aria-pressed="${op === current}" title="${this._t("rule_operator_" + op)}">${this._t("rule_operator_" + op + "_short")}</button>`;
    }
    html += `</div></div>`;
    html += this._hint("rule_operator_hint");

    if (rule.conditions && rule.conditions.length > 0) {
      for (const [i] of rule.conditions.entries()) {
        html += this._renderConditionCard(rule, i);
      }
    } else {
      html += `<div class="rule-no-conditions">${this._t("rule_no_conditions")}</div>`;
    }

    // Add condition
    html += `<div class="rule-condition-add">
      <select class="rule-condition-type-select" data-action="rule-add-condition-type" data-rule="${this._esc(rule.id)}">
        <option value="">${this._t("rule_add_condition")}...</option>
        ${CONDITION_TYPES.map(t => `<option value="${t}">${this._t("cond_" + t)}</option>`).join("")}
      </select>
    </div>`;

    // Save button
    html += `<div class="rule-editor-actions">
      <button class="btn btn-primary" data-action="rule-save" data-id="${this._esc(rule.id)}">${this._t("save")}</button>
    </div>`;

    return html;
  }

  _renderConditionCard(rule, idx) {
    const cond = rule.conditions[idx];
    const paramDefs = CONDITION_PARAMS[cond.type] || [];

    const isContextCond = CONTEXT_DEPENDENT_TYPES.includes(cond.type);
    const previewCell = isContextCond
      ? `<span class="cond-preview cond-preview-context">${this._t("cond_preview_context")}</span>`
      : `<span class="cond-preview" data-cond-preview="${idx}"></span>`;
    let html = `<div class="condition-card">
      <div class="cond-header">
        <span class="cond-head-left">
          <span class="cond-type">${this._t("cond_" + cond.type)}</span>
          ${previewCell}
        </span>
        <button class="btn-icon" data-action="rule-delete-condition" data-rule="${this._esc(rule.id)}" data-idx="${idx}" title="${this._t("delete")}">&#10005;</button>
      </div>`;

    if (paramDefs.length > 0) {
      html += '<div class="cond-params">';
      for (const p of paramDefs) {
        const val = (cond.params && cond.params[p.key] != null) ? cond.params[p.key] : p.default;
        html += '<div class="form-group">';
        html += `<label>${this._t("param_" + p.key)}</label>`;
        if (p.type === "select") {
          html += `<select data-action="cond-param" data-rule="${this._esc(rule.id)}" data-idx="${idx}" data-key="${p.key}">`;
          for (const opt of p.options) {
            const optLabel = this._t("opt_" + opt);
            html += `<option value="${opt}"${val === opt ? " selected" : ""}>${optLabel}</option>`;
          }
          html += '</select>';
        } else if (p.type === "multiselect") {
          const selected = Array.isArray(val) ? val : (val ? [val] : p.default);
          html += `<div class="day-select" data-rule="${this._esc(rule.id)}" data-idx="${idx}" data-key="${p.key}">`;
          for (const opt of p.options) {
            const active = selected.includes(opt);
            html += `<button type="button" class="day-btn${active ? " selected" : ""}" data-action="multiselect-toggle" data-rule="${this._esc(rule.id)}" data-idx="${idx}" data-key="${p.key}" data-val="${opt}">${opt}</button>`;
          }
          html += '</div>';
        } else if (p.type === "time") {
          html += `<input type="time" value="${this._esc(String(val))}" data-action="cond-param" data-rule="${this._esc(rule.id)}" data-idx="${idx}" data-key="${p.key}">`;
        } else if (p.type === "dayselect") {
          const ALL_DAYS = ["mon","tue","wed","thu","fri","sat","sun"];
          const selected = Array.isArray(val) ? val : p.default;
          html += `<div class="day-select" data-action="cond-param" data-rule="${this._esc(rule.id)}" data-idx="${idx}" data-key="${p.key}">`;
          for (const d of ALL_DAYS) {
            const active = selected.includes(d);
            html += `<button type="button" class="day-btn${active ? " selected" : ""}" data-action="day-toggle" data-rule="${this._esc(rule.id)}" data-idx="${idx}" data-key="${p.key}" data-day="${d}">${this._t("day_" + d)}</button>`;
          }
          html += '</div>';
        } else if (p.type === "number") {
          const optional = p.optional ? ` min="1" placeholder="${this._t("param_unlimited")}"` : "";
          html += `<input type="number" value="${this._num(val)}"${p.step ? ' step="' + p.step + '"' : ""}${optional} data-action="cond-param" data-rule="${this._esc(rule.id)}" data-idx="${idx}" data-key="${p.key}">`;
        } else if (p.type === "entity") {
          html += this._renderCondEntitySelect(rule, idx, p.key, val);
        } else {
          html += `<input type="text" value="${this._esc(String(val))}" data-action="cond-param" data-rule="${this._esc(rule.id)}" data-idx="${idx}" data-key="${p.key}">`;
        }
        html += '</div>';
      }
      html += '</div>';
    }
    if (this._isSunAfter(cond)) {
      html += `<div class="cond-window" data-cond-window="${idx}">${this._esc(this._sunWindowText(cond))}</div>`;
    }

    html += '</div>';
    return html;
  }

  _isSunAfter(cond) {
    return cond.type === "time_after_sunrise" || cond.type === "time_after_sunset";
  }

  // "Next: 16:41 - 16:46", from the next sunrise or sunset Home Assistant reports
  _sunWindowText(cond) {
    const attrs = this._hass?.states?.["sun.sun"]?.attributes || {};
    const event = Date.parse(cond.type === "time_after_sunrise" ? attrs.next_rising : attrs.next_setting);
    if (!Number.isFinite(event)) return "";
    const start = event / 1000 + this._num(cond.params?.offset, 0) * 60;
    const duration = this._num(cond.params?.duration, 0);
    if (duration <= 0) return this._t("cond_window_from").replace("{start}", this._formatMoment(start));
    return this._t("cond_window").replace("{start}", this._formatMoment(start)).replace("{end}", this._formatMoment(start + duration * 60));
  }

  // Covers a rule applies to; without any assignment it applies to all of them
  _ruleCoverApplies(cover, facadeIds, coverIds) {
    if (!facadeIds.length && !coverIds.length) return true;
    return coverIds.includes(cover.entity_id) || facadeIds.includes(cover.facade_id);
  }

  _renderRuleCoverPositions(rule) {
    const covers = Object.values(this._config.covers || {});
    if (!covers.length) return "";
    const own = rule.cover_positions || {};
    const input = (cover, key, value, fallback, label) => `<input type="number" min="0" max="100" value="${this._num(value)}" placeholder="${this._num(fallback, this._t("none"))}" aria-label="${this._esc(cover.name)} - ${label}" title="${label}" data-cover-pos="${key}" data-rule="${this._esc(rule.id)}">`;

    let html = `<div class="form-group">
      <label>${this._t("rule_cover_positions")}</label>`;
    for (const c of covers) {
      const values = own[c.entity_id] || {};
      const hidden = this._ruleCoverApplies(c, rule.facade_ids || [], rule.cover_ids || []) ? "" : " hidden";
      html += `<div class="cover-pos-row" data-cover-pos-row="${this._esc(c.entity_id)}" data-rule="${this._esc(rule.id)}"${hidden}>`;
      html += `<span class="cover-pos-name">${this._esc(c.name)}</span>`;
      html += input(c, "position", values.position, rule.target_position, this._t("rule_cover_pos_label"));
      if (c.supports_tilt || values.tilt_position != null) {
        html += input(c, "tilt_position", values.tilt_position, rule.target_tilt_position, this._t("rule_cover_tilt_label"));
      }
      html += '</div>';
    }
    html += this._hint("rule_cover_positions_hint");
    html += '</div>';
    return html;
  }

  // Facade and cover chips change without a re-render: show matching rows
  _refreshCoverPosRows(ruleId) {
    const root = this.shadowRoot;
    const selected = (action, key) => Array.from(root.querySelectorAll(`[data-action="${action}"][data-rule="${ruleId}"].selected`), el => el.dataset[key]);
    const facadeIds = selected("rule-facade-toggle", "facade");
    const coverIds = selected("rule-cover-toggle", "cover");
    root.querySelectorAll(`[data-cover-pos-row][data-rule="${ruleId}"]`).forEach(row => {
      const cover = (this._config.covers || {})[row.dataset.coverPosRow];
      row.hidden = !cover || !this._ruleCoverApplies(cover, facadeIds, coverIds);
    });
  }

  /* ============================================================
   * TAB: Scenarios
   * ============================================================ */
  _renderScenarios() {
    const scenarios = this._config.scenarios || {};
    const rules = this._config.rules || {};
    const activeId = (this._config.settings || {}).active_scenario || this._config.active_scenario;
    const entries = Object.values(scenarios);

    let html = '<div class="card-grid">';

    for (const sc of entries) {
      const isActive = sc.id === activeId;
      const isEditing = this._editingScenario === sc.id;

      if (isEditing) {
        html += this._renderScenarioEditForm(sc, rules, isActive);
      } else {
        html += this._renderScenarioCard(sc, rules, isActive);
      }
    }

    // Add
    if (this._addingScenario) {
      html += this._renderScenarioAddForm();
    } else {
      html += `<button class="add-card" data-action="scenario-add-start">+ ${this._t("scenario_add")}</button>`;
    }

    html += '</div>';
    return html;
  }

  _renderScenarioCard(sc, rules, isActive) {
    const ruleEntries = Object.values(rules);
    let html = `<div class="scenario-card${isActive ? " active-scenario" : ""}">
      <div class="sc-header">
        <div class="sc-name">
          ${sc.icon ? `<ha-icon icon="${this._esc(sc.icon)}" class="scenario-card-icon"></ha-icon>` : ""}${this._esc(sc.name)}
          ${isActive ? `<span class="chip">${this._t("active")}</span>` : ""}
        </div>
        <div class="sc-actions">
          ${!isActive ? `<button class="btn btn-primary btn-sm" data-action="scenario-activate" data-id="${this._esc(sc.id)}">${this._t("activate")}</button>` : ""}
          <button class="btn btn-secondary btn-sm" data-action="scenario-edit" data-id="${this._esc(sc.id)}">${this._t("edit")}</button>
          <button class="btn btn-danger btn-sm" data-action="scenario-delete" data-id="${this._esc(sc.id)}">${this._t("delete")}</button>
        </div>
      </div>`;

    // Rules list with enabled/disabled toggles
    const draft = this._scenarioDrafts[sc.id];
    const disabledRules = draft || sc.rules_disabled || [];
    html += '<div class="sc-rules">';
    if (ruleEntries.length === 0) {
      html += `<div class="scenario-no-rules">${this._t("scenario_no_rules")}</div>`;
    } else {
      for (const r of ruleEntries) {
        const disabled = disabledRules.includes(r.id);
        html += `<div class="sc-rule-row">
          <span${disabled ? ' class="sc-rule-disabled"' : ""}>${this._esc(r.name)}</span>
          <label class="toggle">
            <input type="checkbox" ${!disabled ? "checked" : ""} data-action="scenario-rule-toggle" data-scenario="${this._esc(sc.id)}" data-rule="${this._esc(r.id)}">
            <span class="toggle-slider"></span>
          </label>
        </div>`;
      }
    }
    html += '</div>';
    html += `<div class="sc-footer"${draft ? "" : " hidden"}>
      <span class="sc-footer-text" role="status">${this._t("scenario_unsaved")}</span>
      <button class="btn btn-secondary btn-sm" data-action="scenario-rules-cancel" data-id="${this._esc(sc.id)}">${this._t("cancel")}</button>
      <button class="btn btn-primary btn-sm" data-action="scenario-rules-save" data-id="${this._esc(sc.id)}">${this._t("save")}</button>
    </div>`;
    html += '</div>';
    return html;
  }

  _renderScenarioIconPicker(currentIcon) {
    const selected = (currentIcon || "").trim();
    const inGrid = SCENARIO_ICON_CHOICES.includes(selected);
    const customValue = inGrid ? "" : selected;
    let grid = "";
    for (const ic of SCENARIO_ICON_CHOICES) {
      const cls = ic === selected ? "icon-picker-btn selected" : "icon-picker-btn";
      grid += `<button type="button" class="${cls}" data-action="scenario-icon-pick" data-icon="${this._esc(ic)}" title="${this._esc(ic)}"><ha-icon icon="${this._esc(ic)}"></ha-icon></button>`;
    }
    return `
      <input type="hidden" data-scenario-field="icon" value="${this._esc(selected)}">
      <div class="icon-picker-grid">${grid}</div>
      <details class="icon-picker-custom"${customValue ? " open" : ""}>
        <summary>${this._t("scenario_icon_custom")}</summary>
        <div class="icon-picker-custom-body">
          <input type="text" data-scenario-icon-custom value="${this._esc(customValue)}" placeholder="mdi:lightbulb">
          <div class="icon-picker-custom-hint">${this._t("scenario_icon_custom_hint")}</div>
        </div>
      </details>`;
  }

  _renderScenarioEditForm(sc, rules, isActive) {
    let html = `<div class="inline-form">
      <div class="form-group">
        <label>${this._t("name")}</label>
        <input type="text" value="${this._esc(sc.name)}" data-scenario-field="name">
      </div>
      <div class="form-group">
        <label>${this._t("scenario_icon")}</label>
        ${this._renderScenarioIconPicker(sc.icon || "")}
      </div>
      <div class="form-actions">
        <button class="btn btn-secondary" data-action="scenario-edit-cancel">${this._t("cancel")}</button>
        <button class="btn btn-primary" data-action="scenario-edit-save" data-id="${this._esc(sc.id)}">${this._t("save")}</button>
      </div>
    </div>`;
    return html;
  }

  _renderScenarioAddForm() {
    let html = `<div class="inline-form">
      <div class="form-group">
        <label>${this._t("name")}</label>
        <input type="text" value="" data-scenario-field="name" placeholder="${this._t("name")}">
      </div>
      <div class="form-group">
        <label>${this._t("scenario_icon")}</label>
        ${this._renderScenarioIconPicker("mdi:home")}
      </div>
      <div class="form-actions">
        <button class="btn btn-secondary" data-action="scenario-add-cancel">${this._t("cancel")}</button>
        <button class="btn btn-primary" data-action="scenario-add-save">${this._t("add")}</button>
      </div>
    </div>`;
    return html;
  }

  /* ============================================================
   * TAB: Settings
   * ============================================================ */
  _renderEntitySelect(field, currentValue, domain, deviceClass) {
    if (!this._hass || !this._hass.states) return `<input type="text" value="${this._esc(currentValue || "")}" data-settings-field="${field}">`;
    const entities = Object.values(this._hass.states)
      .filter(s => {
        if (!s.entity_id.startsWith(domain + ".")) return false;
        if (deviceClass && s.attributes.device_class !== deviceClass) return false;
        return true;
      })
      .sort((a, b) => (a.attributes.friendly_name || a.entity_id).localeCompare(b.attributes.friendly_name || b.entity_id));
    let html = `<select data-settings-field="${field}">`;
    html += `<option value="">-- ${this._t("none")} --</option>`;
    for (const e of entities) {
      const name = e.attributes.friendly_name || e.entity_id;
      const sel = e.entity_id === currentValue ? " selected" : "";
      html += `<option value="${this._esc(e.entity_id)}"${sel}>${this._esc(name)} (${this._esc(e.entity_id)})</option>`;
    }
    html += "</select>";
    return html;
  }

  _renderCoverEntitySelect(field, currentValue, coverId, domain, deviceClass) {
    if (!this._hass || !this._hass.states) return `<input type="text" value="${this._esc(currentValue || "")}" data-action="cover-input" data-id="${this._esc(coverId)}" data-field="${field}">`;
    const entities = Object.values(this._hass.states)
      .filter(s => {
        if (!s.entity_id.startsWith(domain + ".")) return false;
        if (deviceClass && s.attributes.device_class !== deviceClass) return false;
        return true;
      })
      .sort((a, b) => (a.attributes.friendly_name || a.entity_id).localeCompare(b.attributes.friendly_name || b.entity_id));
    let html = `<select data-action="cover-input" data-id="${this._esc(coverId)}" data-field="${field}">`;
    html += `<option value="">-- ${this._t("none")} --</option>`;
    for (const e of entities) {
      const name = e.attributes.friendly_name || e.entity_id;
      const sel = e.entity_id === currentValue ? " selected" : "";
      html += `<option value="${this._esc(e.entity_id)}"${sel}>${this._esc(name)}</option>`;
    }
    html += "</select>";
    return html;
  }

  // Entity picker for rule conditions (state_is). Not domain-restricted: any
  // entity can be checked. A plain <select> grows unsearchably long, so this
  // is a text input backed by a <datalist> -- typing filters suggestions by
  // friendly name or entity id, and free text stays allowed (entities that are
  // not loaded yet, future entities).
  _renderCondEntitySelect(rule, idx, key, currentValue) {
    const attrs = `data-action="cond-param" data-rule="${this._esc(rule.id)}" data-idx="${idx}" data-key="${this._esc(key)}"`;
    const cur = currentValue || "";
    if (!this._hass || !this._hass.states) {
      return `<input type="text" value="${this._esc(String(cur))}" ${attrs}>`;
    }
    const listId = `ca-ent-${this._esc(rule.id)}-${idx}`;
    const entities = Object.values(this._hass.states)
      .sort((a, b) => (a.attributes.friendly_name || a.entity_id).localeCompare(b.attributes.friendly_name || b.entity_id));
    let html = `<input type="text" list="${listId}" value="${this._esc(String(cur))}" placeholder="${this._t("param_entity_search")}" autocomplete="off" ${attrs}>`;
    html += `<datalist id="${listId}">`;
    for (const e of entities) {
      const name = e.attributes.friendly_name || e.entity_id;
      // value is the entity id (what gets stored); label shows the friendly name
      html += `<option value="${this._esc(e.entity_id)}">${this._esc(name)}</option>`;
    }
    html += "</datalist>";
    return html;
  }

  _renderSensorValue(entityId, unit) {
    if (!entityId || !this._hass || !this._hass.states) return "";
    const state = this._hass.states[entityId];
    if (!state || state.state === "unavailable" || state.state === "unknown") return "";
    const val = state.state;
    const u = unit || state.attributes.unit_of_measurement || "";
    return '<div class="sensor-current-value">' + this._t("settings_current_value") + ': ' + this._esc(val) + this._esc(u) + '</div>';
  }

  // The four sides of the house with a name and a width each; start and end
  // follow the rotation of the house and are not typed in
  _renderHouseSides(stored, bearing, hint) {
    let rows = "";
    for (const side of HOUSE_SIDES) {
      const given = (stored && stored[side]) || {};
      const width = this._num(given.width, 90);
      const edges = this._facadeEdges(bearing + SIDE_OFFSETS[side], width);
      rows += `<div class="house-side-row" data-house-side="${side}">
          <span class="house-side-role">${this._t(SIDE_NAME_KEYS[side])}</span>
          <input type="text" maxlength="40" value="${this._esc(given.name || "")}" placeholder="${this._esc(this._t(SIDE_NAME_KEYS[side]))}" aria-label="${this._esc(this._t("name"))}" data-house-side-name>
          <input type="number" min="1" max="359" step="1" value="${width}" aria-label="${this._esc(this._t("facade_width"))}" data-house-side-width>
          <span class="house-side-num" data-house-side-start>${edges.start}&#176;</span>
          <span class="house-side-num" data-house-side-end>${edges.end}&#176;</span>
        </div>`;
    }
    return `<div class="house-sides">
        <div class="house-sides-title">${this._t("house_sides_title")}</div>
        ${hint(this._t("house_sides_hint"))}
        <div class="house-sides-grid">
          <span></span>
          <span class="house-sides-head">${this._t("name")}</span>
          <span class="house-sides-head">${this._t("facade_width")}</span>
          <span class="house-sides-head">${this._t("facade_azimuth_start")}</span>
          <span class="house-sides-head">${this._t("facade_azimuth_end")}</span>
          ${rows}
        </div>
      </div>`;
  }

  // Start and end of the sides while the house is turned or a width typed
  _updateHouseSideTable() {
    const root = this.shadowRoot;
    const input = root.querySelector("#house-rotation-input");
    if (!input) return;
    const parsed = parseFloat(input.value);
    const bearing = Number.isFinite(parsed) ? parsed : 180;
    root.querySelectorAll("[data-house-side]").forEach(row => {
      const width = parseFloat(row.querySelector("[data-house-side-width]").value);
      if (!Number.isFinite(width)) return;
      const edges = this._facadeEdges(bearing + SIDE_OFFSETS[row.dataset.houseSide], Math.min(359, Math.max(1, width)));
      row.querySelector("[data-house-side-start]").textContent = edges.start + "\u00B0";
      row.querySelector("[data-house-side-end]").textContent = edges.end + "\u00B0";
    });
  }

  _renderCompassSVG(rotation) {
    const cx = 140, cy = 140, r = 88, hr = 28;
    const sunState = this._hass ? this._hass.states["sun.sun"] : null;
    const sunAz = sunState ? parseFloat(sunState.attributes.azimuth) : null;
    const sunEl = sunState ? parseFloat(sunState.attributes.elevation) : null;
    const belowHorizon = sunEl != null && sunEl < 0;

    // Facade arcs -- muted, harmonized palette (same saturation, varying hue).
    // Two layers per arc: wide faint underlay + narrow crisp core, round caps.
    const facades = this._config ? Object.values(this._config.facades || {}) : [];
    let facadeArcs = "";
    const facadeColors = ["#7da7c8", "#7fb89e", "#c4a979", "#c98969", "#b878a1", "#8a7eb5"];
    facades.forEach((f, i) => {
      const startDeg = (f.azimuth_start - 90) * Math.PI / 180;
      const endDeg = (f.azimuth_end - 90) * Math.PI / 180;
      const arcR = r - 8;
      const x1 = cx + arcR * Math.cos(startDeg), y1 = cy + arcR * Math.sin(startDeg);
      const x2 = cx + arcR * Math.cos(endDeg), y2 = cy + arcR * Math.sin(endDeg);
      let sweep = f.azimuth_end - f.azimuth_start;
      if (sweep < 0) sweep += 360;
      const large = sweep > 180 ? 1 : 0;
      const col = facadeColors[i % facadeColors.length];
      const d = `M${x1},${y1} A${arcR},${arcR} 0 ${large},1 ${x2},${y2}`;
      facadeArcs += `<path d="${d}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" opacity="0.18"/>`;
      facadeArcs += `<path d="${d}" fill="none" stroke="${col}" stroke-width="3.5" stroke-linecap="round" opacity="0.9"/>`;
      // Label
      const midDeg = (f.azimuth_start + sweep / 2 - 90) * Math.PI / 180;
      const lx = cx + (arcR - 15) * Math.cos(midDeg), ly = cy + (arcR - 15) * Math.sin(midDeg);
      facadeArcs += `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="central" font-size="9" letter-spacing="0.3" fill="${col}" font-weight="600">${this._esc(f.name.substring(0, 8))}</text>`;
    });

    // Sun position -- soft radial glow behind the disc, fine rays, and a
    // light cone rendered as a directional gradient fading toward the house
    let sunMarker = "";
    let sunBeams = "";
    let beamGradient = "";
    if (sunAz != null && !isNaN(sunAz) && !belowHorizon) {
      const sunRad = (sunAz - 90) * Math.PI / 180;
      const sr = r + 28;
      const sx = cx + sr * Math.cos(sunRad), sy = cy + sr * Math.sin(sunRad);
      // Sun symbol rays (radiating outward)
      const symbolRays = [0,45,90,135,180,225,270,315].map(d => {
        const rr = d * Math.PI / 180;
        const x1 = sx + 10.5 * Math.cos(rr), y1 = sy + 10.5 * Math.sin(rr);
        const x2 = sx + 14.5 * Math.cos(rr), y2 = sy + 14.5 * Math.sin(rr);
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--ca-sun)" stroke-width="1.5" stroke-linecap="round" opacity="0.9"/>`;
      }).join("");
      // Light cone toward house facade (trapezoid: narrow at sun, wide at house)
      const dx = cx - sx, dy = cy - sy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const ndx = dx / dist, ndy = dy / dist;
      const perpX = -ndy, perpY = ndx;
      const sunW = 4;
      const facadeW = hr + 20;
      const facadeDist = dist + hr * 0.5 + 20;
      const fx = sx + ndx * facadeDist, fy = sy + ndy * facadeDist;
      beamGradient = `<linearGradient id="ca-beam" gradientUnits="userSpaceOnUse" x1="${sx}" y1="${sy}" x2="${fx}" y2="${fy}">
          <stop offset="0" stop-color="var(--ca-sun)" stop-opacity="0.22"/>
          <stop offset="1" stop-color="var(--ca-sun)" stop-opacity="0.02"/>
        </linearGradient>`;
      sunBeams = `<polygon points="${sx + perpX * sunW},${sy + perpY * sunW} ${sx - perpX * sunW},${sy - perpY * sunW} ${fx - perpX * facadeW},${fy - perpY * facadeW} ${fx + perpX * facadeW},${fy + perpY * facadeW}" fill="url(#ca-beam)"/>`;
      sunMarker = `<circle cx="${sx}" cy="${sy}" r="20" fill="url(#ca-sun-glow)" pointer-events="none"/>
        ${symbolRays}<circle cx="${sx}" cy="${sy}" r="7" fill="var(--ca-sun)" stroke="var(--ca-sun-outline)" stroke-width="1"/>
        <text x="${sx}" y="${sy + 27}" text-anchor="middle" font-size="9" fill="var(--ca-sun)" font-weight="600">\u2220${Math.round(sunEl)}\u00B0</text>`;
    }

    // Outdoor temperature info text at bottom of SVG
    let infoText = "";
    const settings = this._config ? this._config.settings || {} : {};
    const tempEntity = settings.outdoor_temp_sensor;
    if (tempEntity && this._hass?.states[tempEntity]) {
      const tempState = this._hass.states[tempEntity];
      const tempVal = parseFloat(tempState.state);
      if (!isNaN(tempVal)) {
        infoText = `${this._t("settings_outdoor_temp_short")} ${tempVal.toFixed(1)}\u00B0C`;
      }
    }

    const svgW = 280, svgH = infoText ? 302 : 288;
    const infoSvg = infoText ? `<text x="${cx}" y="${svgH - 4}" text-anchor="middle" font-size="11" fill="var(--ca-secondary-text)">${infoText}</text>` : "";
    return `<svg id="compass-svg" class="compass-svg-root" width="${svgW}" height="${svgH}" viewBox="0 0 ${svgW} ${svgH}">
      <defs>
        <filter id="ca-house-shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="1.5" stdDeviation="2.5" flood-color="#000" flood-opacity="0.3"/>
        </filter>
        <radialGradient id="ca-sun-glow">
          <stop offset="0" stop-color="var(--ca-sun)" stop-opacity="0.35"/>
          <stop offset="1" stop-color="var(--ca-sun)" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="ca-house-sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff" stop-opacity="0.09"/>
          <stop offset="1" stop-color="#fff" stop-opacity="0"/>
        </linearGradient>
        ${beamGradient}
      </defs>
      <!-- Compass rings: quiet outer ring, fine dotted inner ring -->
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--divider-color)" stroke-width="1"/>
      <circle cx="${cx}" cy="${cy}" r="${r - 20}" fill="none" stroke="var(--divider-color)" stroke-width="1" stroke-dasharray="0.5 6" stroke-linecap="round" opacity="0.8"/>
      <!-- Cardinal directions (fixed); N carries the accent as rotation reference -->
      <text x="${cx}" y="${cy - r - 8}" text-anchor="middle" font-size="12" font-weight="700" letter-spacing="1" fill="var(--ca-primary)">N</text>
      <text x="${cx}" y="${cy + r + 18}" text-anchor="middle" font-size="12" font-weight="600" letter-spacing="1" fill="var(--ca-secondary-text)">S</text>
      <text x="${cx + r + 11}" y="${cy + 4}" text-anchor="middle" font-size="12" font-weight="600" letter-spacing="1" fill="var(--ca-secondary-text)">E</text>
      <text x="${cx - r - 11}" y="${cy + 4}" text-anchor="middle" font-size="12" font-weight="600" letter-spacing="1" fill="var(--ca-secondary-text)">W</text>
      <!-- North marker: filled triangle pointing inward from the ring -->
      <polygon points="${cx - 3.5},${cy - r} ${cx + 3.5},${cy - r} ${cx},${cy - r + 8}" fill="var(--ca-primary)"/>
      <!-- Tick marks (north replaced by the triangle marker) -->
      ${[45,90,135,180,225,270,315].map(d => { const rad=(d-90)*Math.PI/180; const i=d%90===0?9:5; return `<line x1="${cx+(r-i)*Math.cos(rad)}" y1="${cy+(r-i)*Math.sin(rad)}" x2="${cx+r*Math.cos(rad)}" y2="${cy+r*Math.sin(rad)}" stroke="var(--primary-text-color)" stroke-width="${d%90===0?1.5:1}" opacity="${d%90===0?0.5:0.25}"/>`; }).join("")}
      <!-- Sun beams (behind house) -->
      ${sunBeams}
      <!-- House (rotated, on top of beams) -->
      <g id="compass-house" transform="rotate(${rotation}, ${cx}, ${cy})" data-action="house-drag-start" filter="url(#ca-house-shadow)">
        <rect x="${cx - hr}" y="${cy - hr}" width="${hr * 2}" height="${hr * 2}" rx="4" fill="var(--primary-background-color, #1c1c1c)" stroke="var(--primary-color)" stroke-width="1.5"/>
        <rect x="${cx - hr + 1.5}" y="${cy - hr + 1.5}" width="${hr * 2 - 3}" height="${hr * 2 - 3}" rx="3" fill="url(#ca-house-sheen)" stroke="none" pointer-events="none"/>
        <!-- Thick line: the living area of the house (south before rotation) -->
        <line x1="${cx - hr + 7}" y1="${cy + hr}" x2="${cx + hr - 7}" y2="${cy + hr}" stroke="var(--primary-color)" stroke-width="2.5" stroke-linecap="round" pointer-events="none"/>
        <text id="compass-degree-label" x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="12" font-weight="600" fill="var(--primary-text-color)" opacity="0.75" pointer-events="none">${((rotation + 180) % 360 + 360) % 360}°</text>
        <text x="${cx}" y="${cy + hr - 6}" text-anchor="middle" font-size="7" font-weight="700" letter-spacing="0.8" fill="var(--primary-color)" opacity="0.9" pointer-events="none">LIVING</text>
      </g>
      <!-- Facade arcs -->
      ${facadeArcs}
      <!-- Sun -->
      ${sunMarker}
      <!-- Info -->
      ${infoSvg}
    </svg>`;
  }

  _renderSettings() {
    const s = this._config.settings || {};
    const hint = (text) => `<div class="settings-hint">${text}</div>`;
    const hintIntro = (text) => `<div class="settings-hint-intro">${text}</div>`;
    const active = this._activeSettingsSection || "general";

    const sections = [
      { id: "general", labelKey: "settings_section_general", icon: this._lucideIcon("sliders", 16) },
      { id: "house", labelKey: "settings_section_house", icon: this._lucideIcon("house", 16) },
      { id: "facades", labelKey: "settings_section_facades", icon: this._lucideIcon("facades", 16) },
      { id: "sensors", labelKey: "settings_section_sensors", icon: this._lucideIcon("gauge", 16) },
      { id: "comfort", labelKey: "settings_section_comfort", icon: this._lucideIcon("thermometer", 16) },
      { id: "wind", labelKey: "settings_section_wind", icon: this._lucideIcon("wind", 16) },
      { id: "solar", labelKey: "settings_section_solar", icon: this._lucideIcon("sun", 16) },
      { id: "automation", labelKey: "settings_section_automation", icon: this._lucideIcon("cog", 16) },
      { id: "backup", labelKey: "settings_section_backup", icon: this._lucideIcon("archive", 16) }
    ];

    let html = '<div class="settings-shell">';

    // Sidebar navigation
    html += '<aside class="settings-nav" role="tablist" aria-label="' + this._esc(this._tt("tabs", "settings")) + '">';
    for (const sec of sections) {
      const isActive = sec.id === active;
      const cls = "settings-nav-btn" + (isActive ? " active" : "");
      html += '<button class="' + cls + '" role="tab" aria-selected="' + (isActive ? "true" : "false") + '" data-action="settings-section" data-section="' + sec.id + '">';
      html += '<span class="settings-nav-icon">' + sec.icon + '</span>';
      html += '<span class="settings-nav-label">' + this._esc(this._t(sec.labelKey)) + '</span>';
      html += '</button>';
    }
    html += '</aside>';

    // Content column
    html += '<div class="settings-content"><div class="settings-stack">';

    // General section: behaviour of the panel itself
    if (active === "general") {
      html += `<div class="card">
      <div class="card-header">${this._lucideIcon("sliders")} ${this._t("settings_section_general")}</div>
      <div class="card-body">
        <div class="form-group">
          <label>${this._t("settings_language")}</label>
          <select data-settings-field="panel_language">
            ${["auto", ...Object.keys(LANGUAGE_NAMES)].map(code => `<option value="${code}"${code === (s.panel_language || "auto") ? " selected" : ""}>${this._esc(code === "auto" ? this._t("settings_language_auto") : LANGUAGE_NAMES[code])}</option>`).join("")}
          </select>
          ${hint(this._t("settings_language_hint"))}
        </div>
        <div class="form-group">
          <label>${this._t("settings_slider_step")}</label>
          <input type="number" step="1" min="1" max="25" value="${this._num(s.slider_step, 1)}" data-settings-field="slider_step">
          ${hint(this._t("settings_slider_step_hint"))}
        </div>
        <div class="form-group">
          <label class="checkbox-row">
            <input type="checkbox" data-settings-field="slider_drag_only" ${s.slider_drag_only ? "checked" : ""}>
            <span>${this._t("settings_slider_drag_only")}</span>
          </label>
          ${hint(this._t("settings_slider_drag_only_hint"))}
        </div>
        ${this._renderAccentField(s.accent_color, hint)}
        ${this._renderShadeField(s.background_shade, hint)}
      </div>
    </div>`;
    }

    // House section
    if (active === "house") {
      const rot = this._num(s.house_rotation, 0);
      const bearing = ((rot + 180) % 360 + 360) % 360;
      html += `<div class="card">
      <div class="card-header">${this._lucideIcon("house")} ${this._t("settings_section_house")}</div>
      <div class="card-body">
        <div class="settings-house-layout">
          <div class="form-group settings-house-input">
            <label>${this._t("settings_house_rotation")}</label>
            <input type="number" step="0.5" min="0" max="360" value="${bearing}" data-settings-field="house_rotation" id="house-rotation-input">
            <div class="rotation-quick">
              <button type="button" class="rotation-quick-btn" data-action="rotate-by" data-delta="-45">−45°</button>
              <button type="button" class="rotation-quick-btn" data-action="rotate-by" data-delta="-5">−5°</button>
              <button type="button" class="rotation-quick-btn rotation-quick-reset" data-action="rotate-by" data-set="180">${this._t("settings_house_rotation_reset")}</button>
              <button type="button" class="rotation-quick-btn" data-action="rotate-by" data-delta="5">+5°</button>
              <button type="button" class="rotation-quick-btn" data-action="rotate-by" data-delta="45">+45°</button>
            </div>
            ${hint(this._t("settings_house_rotation_hint"))}
          </div>
          <div class="settings-house-compass">${this._renderCompassSVG(rot)}</div>
        </div>
        ${this._renderHouseSides(s.house_sides, bearing, hint)}
      </div>
    </div>`;
    }

    // Facades section, with its own add, edit and save buttons
    if (active === "facades") html += this._renderFacades();

    // Sensors section (outdoor/indoor/weather/workday)
    if (active === "sensors") {
      html += `<div class="card">
      <div class="card-header">${this._lucideIcon("gauge")} ${this._t("settings_section_sensors")}</div>
      <div class="card-body">
        <div class="form-row">
          <div class="form-group">
            <label>${this._t("settings_outdoor_temp")}</label>
            ${this._renderEntitySelect("outdoor_temp_sensor", s.outdoor_temp_sensor, "sensor", "temperature")}
            ${this._renderSensorValue(s.outdoor_temp_sensor, "\u00B0")}
            ${hint(this._t("settings_outdoor_temp_hint"))}
          </div>
          <div class="form-group">
            <label>${this._t("settings_indoor_temp")}</label>
            ${this._renderEntitySelect("indoor_temp_sensor", s.indoor_temp_sensor, "sensor", "temperature")}
            ${this._renderSensorValue(s.indoor_temp_sensor, "\u00B0")}
            ${hint(this._t("settings_indoor_temp_hint"))}
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>${this._t("settings_weather")}</label>
            ${this._renderEntitySelect("weather_entity", s.weather_entity, "weather", null)}
            ${this._renderSensorValue(s.weather_entity)}
            ${hint(this._t("settings_weather_hint"))}
          </div>
          <div class="form-group">
            <label>${this._t("settings_workday_sensor")}</label>
            ${this._renderEntitySelect("workday_sensor", s.workday_sensor, "binary_sensor", null)}
            ${this._renderSensorValue(s.workday_sensor)}
            ${hint(this._t("settings_workday_hint"))}
          </div>
        </div>
      </div>
    </div>`;
    }

    // Comfort section
    if (active === "comfort") {
      html += `<div class="card">
      <div class="card-header">${this._lucideIcon("thermometer")} ${this._t("settings_section_comfort")}</div>
      <div class="card-body">
        ${hintIntro(this._t("settings_comfort_hint"))}
        <div class="form-row">
          <div class="form-group">
            <label>${this._t("settings_comfort_min")}</label>
            <input type="number" step="0.5" value="${this._num(s.comfort_temp_min, 21)}" data-settings-field="comfort_temp_min">
          </div>
          <div class="form-group">
            <label>${this._t("settings_comfort_max")}</label>
            <input type="number" step="0.5" value="${this._num(s.comfort_temp_max, 25)}" data-settings-field="comfort_temp_max">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>${this._t("settings_comfort_hysteresis")}</label>
            <input type="number" step="0.1" min="0.1" max="5" value="${this._num(s.comfort_hysteresis, 1)}" data-settings-field="comfort_hysteresis">
            ${hint(this._t("settings_comfort_hysteresis_hint"))}
          </div>
          <div class="form-group">
            <label>${this._t("settings_threshold_hysteresis")}</label>
            <input type="number" step="0.1" min="0" max="5" value="${this._num(s.threshold_hysteresis, 0.5)}" data-settings-field="threshold_hysteresis">
            ${hint(this._t("settings_threshold_hysteresis_hint"))}
          </div>
        </div>
      </div>
    </div>`;
    }

    // Wind section
    if (active === "wind") {
      html += `<div class="card">
      <div class="card-header">${this._lucideIcon("wind")} ${this._t("settings_section_wind")}</div>
      <div class="card-body">
        ${hintIntro(this._t("settings_wind_hint"))}
        <div class="form-group">
          <label>${this._t("settings_wind_sensor")}</label>
          ${this._renderEntitySelect("wind_sensor", s.wind_sensor, "sensor", "wind_speed")}
          ${this._renderSensorValue(s.wind_sensor, " km/h")}
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>${this._t("settings_wind_threshold")}</label>
            <input type="number" step="1" min="0" value="${this._num(s.wind_speed_threshold, 0)}" data-settings-field="wind_speed_threshold">
          </div>
          <div class="form-group">
            <label>${this._t("settings_wind_hysteresis")}</label>
            <input type="number" step="1" min="0" value="${this._num(s.wind_speed_hysteresis, 0)}" data-settings-field="wind_speed_hysteresis">
          </div>
        </div>
      </div>
    </div>`;
    }

    // Solar section
    if (active === "solar") {
      html += `<div class="card">
      <div class="card-header">${this._lucideIcon("sun", 18)} ${this._t("settings_section_solar")}</div>
      <div class="card-body">
        ${hintIntro(this._t("settings_solar_hint"))}
        <div class="form-group">
          <label>${this._t("settings_solar_sensor")}</label>
          ${this._renderEntitySelect("solar_sensor", s.solar_sensor, "sensor")}
          ${this._renderSensorValue(s.solar_sensor)}
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>${this._t("settings_solar_threshold")}</label>
            <input type="number" step="100" min="0" value="${this._num(s.solar_threshold, 0)}" data-settings-field="solar_threshold">
            ${hint(this._t("settings_solar_threshold_hint"))}
          </div>
          <div class="form-group">
            <label>${this._t("settings_solar_hysteresis")}</label>
            <input type="number" step="100" min="0" value="${this._num(s.solar_hysteresis, 0)}" data-settings-field="solar_hysteresis">
            ${hint(this._t("settings_solar_hysteresis_hint"))}
          </div>
        </div>
      </div>
    </div>`;
    }

    // Automation section
    if (active === "automation") {
      html += `<div class="card">
      <div class="card-header">${this._lucideIcon("cog")} ${this._t("settings_section_automation")}</div>
      <div class="card-body">
        <div class="form-group">
          <label>${this._t("settings_pause_duration")}</label>
          <input type="number" min="0" max="480" value="${this._num(s.pause_duration, 10)}" data-settings-field="pause_duration">
          ${hint(this._t("settings_pause_duration_hint"))}
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>${this._t("settings_lock_position")}</label>
            <input type="number" min="0" max="100" value="${this._num(s.lock_position, 100)}" data-settings-field="lock_position">
            ${hint(this._t("settings_lock_position_hint"))}
          </div>
          <div class="form-group">
            <label>${this._t("settings_vent_position")}</label>
            <input type="number" min="0" max="100" value="${this._num(s.vent_position, 30)}" data-settings-field="vent_position">
            ${hint(this._t("settings_vent_position_hint"))}
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>${this._t("settings_lock_tilt_position")}</label>
            <input type="number" min="0" max="100" value="${this._num(s.lock_tilt_position, "")}" data-settings-field="lock_tilt_position">
            ${hint(this._t("settings_lock_tilt_position_hint"))}
          </div>
          <div class="form-group">
            <label>${this._t("settings_vent_tilt_position")}</label>
            <input type="number" min="0" max="100" value="${this._num(s.vent_tilt_position, "")}" data-settings-field="vent_tilt_position">
            ${hint(this._t("settings_vent_tilt_position_hint"))}
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>${this._t("settings_min_position_change")}</label>
            <input type="number" min="1" max="50" value="${this._num(s.min_position_change, 5)}" data-settings-field="min_position_change">
            ${hint(this._t("settings_min_position_change_hint"))}
          </div>
          <div class="form-group">
            <label>${this._t("settings_min_time")}</label>
            <input type="number" min="60" max="3600" value="${this._num(s.min_time_between_changes, 300)}" data-settings-field="min_time_between_changes">
            ${hint(this._t("settings_min_time_hint"))}
          </div>
        </div>
        <div class="form-group">
          <label>${this._t("settings_command_stagger")}</label>
          <input type="number" step="0.1" min="0" max="2" value="${this._num(s.command_stagger, 0)}" data-settings-field="command_stagger">
          ${hint(this._t("settings_command_stagger_hint"))}
        </div>
        <div class="form-group">
          <label class="checkbox-row">
            <input type="checkbox" data-settings-field="logbook_enabled" ${s.logbook_enabled !== false ? "checked" : ""}>
            <span>${this._t("settings_logbook_enabled")}</span>
          </label>
          ${hint(this._t("settings_logbook_enabled_hint"))}
        </div>
        <div class="form-group">
          <label class="checkbox-row">
            <input type="checkbox" data-settings-field="update_check_enabled" ${s.update_check_enabled !== false ? "checked" : ""}>
            <span>${this._t("settings_update_check_enabled")}</span>
          </label>
          ${hint(this._t("settings_update_check_enabled_hint"))}
        </div>
      </div>
    </div>`;
    }

    // Save bar - for all sections that store settings
    if (active !== "backup" && active !== "facades") {
      html += `<div class="settings-save-bar">
      <button class="btn btn-primary" data-action="settings-save">${this._t("save")}</button>
    </div>`;
    }

    // Backup section
    if (active === "backup") {
      html += `<div class="card">
      <div class="card-header">${this._lucideIcon("archive")} ${this._t("settings_section_backup")}</div>
      <div class="card-body">
        ${hintIntro(this._t("settings_backup_hint"))}
        <div class="settings-backup-actions">
          <button class="btn" data-action="backup-export">${this._t("settings_export")}</button>
          <button class="btn" data-action="backup-import">${this._t("settings_import")}</button>
          <input type="file" accept=".json" data-action="backup-file" hidden>
        </div>
      </div>
    </div>`;
    }

    html += '</div></div></div>'; // close settings-stack, settings-content, settings-shell
    return html;
  }

  _renderLog() {
    if (this._logEntries === null) {
      this._loadLog();
      return '<div class="state-msg"><div class="spinner"></div><div>' + this._t("log_loading") + '</div></div>';
    }

    let html = '';

    // Filter buttons
    const filters = [null, "position", "status", "rule", "wind"];
    html += '<div class="log-filter-bar">';
    for (const f of filters) {
      const active = this._logFilter === f ? " active" : "";
      const label = f ? this._t("log_type_" + f) : this._t("log_filter_all");
      html += '<button class="btn btn-sm' + active + '" data-action="log-filter" data-filter="' + (f || '') + '">' + label + '</button>';
    }
    html += '<button class="btn btn-sm btn-danger" data-action="log-clear">' + this._t("log_clear") + '</button>';
    html += '</div>';

    let entries = this._logEntries;
    if (this._logFilter) {
      entries = entries.filter(e => e.type === this._logFilter);
    }

    if (entries.length === 0) {
      return html + '<div class="empty-state">' + this._t("log_empty") + '</div>';
    }

    html += '<div class="card"><div class="table-scroll"><table class="data-table">';
    html += '<thead><tr>';
    html += '<th>' + this._t("log_time") + '</th>';
    html += '<th>' + this._t("log_event") + '</th>';
    html += '<th>' + this._t("log_cover") + '</th>';
    html += '<th>' + this._t("log_message") + '</th>';
    html += '</tr></thead><tbody>';

    for (const e of entries) {
      const time = new Date(e.ts * 1000).toLocaleString(this._lang());
      const typeLabel = this._t("log_type_" + e.type) || e.type;
      const coverName = e.entity_id ? this._getCoverName(e.entity_id) : "–";
      const typeClass = e.type === "wind" ? "status-wind_protected" : e.type === "status" ? "status-paused" : "";
      html += '<tr>';
      html += '<td class="nowrap">' + this._esc(time) + '</td>';
      html += '<td><span class="status-badge ' + typeClass + '">' + this._esc(typeLabel) + '</span></td>';
      html += '<td>' + this._esc(coverName) + '</td>';
      html += '<td>' + this._esc(e.message) + '</td>';
      html += '</tr>';
    }
    html += '</tbody></table></div></div>';
    return html;
  }

  async _loadLog() {
    try {
      const result = await this._ws("shutter_matic/log");
      this._logEntries = result.entries || [];
    } catch (e) {
      this._logEntries = [];
    }
    this._render();
  }

  _updateLiveCells() {
    const root = this.shadowRoot;
    if (!root || !this._config) return;
    // Rewrite markup only when it changed, so links stay clickable
    const setHtml = (el, html) => {
      if (el && el._html !== html) { el.innerHTML = html; el._html = html; }
    };
    for (const [id, c] of Object.entries(this._config.covers || {})) {
      const card = root.querySelector(`[data-card="${id}"]`);
      if (!card) continue;
      const view = this._coverView(c);
      card.className = "cover-card edge-" + view.status;
      card.querySelector("[data-live-name]").textContent = c.name;
      card.querySelector('[data-action="cover-auto"]').checked = c.auto_enabled !== false;
      const temp = card.querySelector("[data-live-temp]");
      temp.textContent = view.temp;
      temp.title = view.tempTitle;
      temp.style.color = view.tempColor;
      setHtml(card.querySelector("[data-live-status]"), view.statusHtml);
      setHtml(card.querySelector("[data-live-facade]"), view.facadeHtml);
      setHtml(card.querySelector("[data-live-rule]"), view.ruleHtml);
      card.querySelector("[data-live-scene]").className = view.sceneClass;
      const slider = card.querySelector("[data-cover-slider]");
      slider.disabled = !view.canMove;
      if (this._slidingCover === id) continue;
      slider.value = this._sliderIndex(view.position ?? 0);
      this._paintSlider(slider);
      card.querySelector(".cc-shutter").style.height = (100 - (view.position ?? 100)) + "%";
      setHtml(card.querySelector("[data-live-position]"), view.positionHtml);
    }
  }

  _formatTimeAgo(ts) {
    const sec = Math.max(0, Math.round(Date.now() / 1000 - ts));
    if (sec < 60) return this._t("cover_just_now");
    const min = Math.floor(sec / 60);
    if (min < 60) return this._t("time_ago_min").replace("{n}", min);
    const h = Math.floor(min / 60);
    const m = min % 60;
    if (m === 0) return this._t("time_ago_h").replace("{n}", h);
    return this._t("time_ago_h_m").replace("{h}", h).replace("{m}", m);
  }

  _formatPauseRemaining(pauseUntil) {
    const remaining = Math.max(0, Math.round(pauseUntil - Date.now() / 1000));
    if (remaining <= 0) return "";
    const min = Math.floor(remaining / 60);
    const sec = remaining % 60;
    return "(" + min + ":" + (sec < 10 ? "0" : "") + sec + ")";
  }

  _startLiveRefresh() {
    this._stopLiveRefresh();
    this._refreshLiveCovers();
    this._liveRefreshTimer = setInterval(() => this._refreshLiveCovers(), 60000);
  }

  _stopLiveRefresh() {
    if (this._liveRefreshTimer) {
      clearInterval(this._liveRefreshTimer);
      this._liveRefreshTimer = null;
    }
  }

  async _refreshLiveCovers() {
    if (!this._config || !this._isLiveTab()) {
      this._stopLiveRefresh();
      return;
    }
    try {
      const result = await this._ws("shutter_matic/config");
      if (result) {
        if (result.live_covers) this._config.live_covers = result.live_covers;
        if (result.live_facades) this._config.live_facades = result.live_facades;
        if (result.active_rules) this._config.active_rules = result.active_rules;
        if (result.covers) this._config.covers = result.covers;
        if (result.live_rules) this._config.live_rules = result.live_rules;
        this._config.next_holiday = result.next_holiday;
        if (this._activeTab === "rules") this._updateRuleNext();
        else this._updateLiveCells();
      }
    } catch (e) { /* silent */ }
  }

  /* ---------- Rule editor: live condition preview ---------- */
  _startCondPreview() {
    this._stopCondPreview();
    this._refreshCondPreview();
    this._condPreviewTimer = setInterval(() => this._refreshCondPreview(), 10000);
  }

  _stopCondPreview() {
    if (this._condPreviewTimer) {
      clearInterval(this._condPreviewTimer);
      this._condPreviewTimer = null;
    }
  }

  async _refreshCondPreview() {
    if (!this._config || this._activeTab !== "rules" || !this._expandedRule) {
      this._stopCondPreview();
      return;
    }
    const rule = this._editableRule(this._expandedRule);
    if (!rule || !rule.conditions || rule.conditions.length === 0) return;
    const conditions = rule.conditions.map(c => ({ type: c.type, params: c.params || {} }));
    let result;
    try {
      result = await this._ws("shutter_matic/rule/preview_conditions", { conditions });
    } catch (e) { return; }
    // The editor may have collapsed or switched tabs during the await.
    if (!result || !Array.isArray(result.results) || this._activeTab !== "rules" || !this._expandedRule) return;
    const root = this.shadowRoot;
    if (!root) return;
    result.results.forEach((res, idx) => {
      const el = root.querySelector('.cond-preview[data-cond-preview="' + idx + '"]');
      if (el) this._applyCondPreview(el, res);
    });
  }

  _applyCondPreview(el, res) {
    if (!res || res.evaluable === false) {
      el.className = "cond-preview cond-preview-context";
      el.textContent = this._t("cond_preview_context");
      return;
    }
    const matched = !!res.matched;
    el.className = "cond-preview " + (matched ? "cond-preview-on" : "cond-preview-off");
    const label = this._t(matched ? "cond_preview_active" : "cond_preview_inactive");
    const actual = this._formatCondActual(res);
    // DOM API (not innerHTML) to satisfy the security hook on live updates.
    el.textContent = "";
    const dot = document.createElement("span");
    dot.className = "cond-preview-dot";
    el.appendChild(dot);
    const txt = document.createElement("span");
    txt.textContent = actual ? (label + " · " + actual) : label;
    el.appendChild(txt);
  }

  _formatCondActual(res) {
    const v = res.actual;
    if (v == null) return "";
    switch (res.kind) {
      case "temp": return v + " °C";
      case "elevation": return v + "°";
      case "weather": return this._i18nOr("weather_" + v, String(v));
      case "day": return this._i18nOr("day_" + v, String(v));
      case "workday": return this._i18nOr("opt_" + v, String(v));
      default: return String(v);
    }
  }

  _i18nOr(key, fallback) {
    const t = this._t(key);
    return (t && t !== key) ? t : fallback;
  }

  _getCoverName(entityId) {
    const covers = this._config ? (this._config.covers || {}) : {};
    const cover = covers[entityId];
    return cover ? cover.name : entityId;
  }

  /* ============================================================
   * Helpers
   * ============================================================ */
  _getActiveScenario() {
    if (!this._config) return null;
    const id = (this._config.settings || {}).active_scenario || this._config.active_scenario;
    return id ? (this._config.scenarios || {})[id] || null : null;
  }

  _getFacadeName(facadeId) {
    if (!facadeId || !this._config) return "-";
    const f = (this._config.facades || {})[facadeId];
    return f ? f.name : "-";
  }

  _getFacadeCovers(facadeId) {
    if (!this._config) return [];
    const covers = this._config.covers || {};
    return Object.values(covers).filter(c => c.facade_id === facadeId);
  }

  _esc(str) {
    if (str == null) return "";
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // Coerce a stored numeric field for safe HTML-attribute interpolation.
  // Returns a finite number, otherwise the fallback (empty string by default).
  // Defense-in-depth against hand-edited .storage files (WS schema already
  // enforces numerics on write).
  _num(v, fallback = "") {
    if (v === null || v === undefined || v === "") return fallback;
    const n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  }

  // Parse a position input clamped to 0-100 (the WS schema rejects values
  // outside), so a typo like 150 saves as 100. Empty/invalid -> fallback.
  _parsePos(v, fallback) {
    if (v === null || v === undefined || v === "") return fallback;
    const n = parseInt(v, 10);
    return Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : fallback;
  }

  /* ============================================================
   * Event delegation (bound once, routes all events)
   * ============================================================ */
  _setupDelegation() {
    if (this._delegationBound) return;
    this._delegationBound = true;
    const root = this.shadowRoot;

    root.addEventListener("click", (e) => this._handleClick(e));
    root.addEventListener("change", (e) => this._handleChange(e));
    root.addEventListener("input", (e) => this._handleInput(e));
    root.addEventListener("focusout", (e) => {
      if (e.target.matches?.("[data-cover-slider]")) this._slidingCover = null;
    });
    root.addEventListener("dragstart", (e) => this._handleDragStart(e));
    root.addEventListener("dragend", (e) => this._handleDragEnd(e));
    root.addEventListener("dragover", (e) => this._handleDragOver(e));
    root.addEventListener("dragleave", (e) => this._handleDragLeave(e));
    root.addEventListener("drop", (e) => this._handleDrop(e));
    // With "drag only" a press beside the knob reaches the box around the
    // slider, where the browser would put a text cursor
    root.addEventListener("mousedown", (e) => {
      if (e.target.classList?.contains("cc-slider-box")) e.preventDefault();
    });
    root.addEventListener("pointerdown", (e) => this._handleHouseDragStart(e));
    root.addEventListener("pointerdown", (e) => this._handleCoverDragStart(e));
    root.addEventListener("pointerup", (e) => this._leaveFieldOnTap(e));
    // Enter/Space activate non-native interactive elements (rows, sort headers)
    root.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const el = e.composedPath()[0];
      if (!el || !el.closest) return;
      const target = el.closest('[data-action][tabindex]');
      if (!target || ["BUTTON", "A", "INPUT", "SELECT", "TEXTAREA", "SUMMARY"].includes(el.tagName)) return;
      e.preventDefault();
      target.click();
    });
  }

  /* ---------- Keyboard (window-level) ---------- */
  _handleKeyDown(e) {
    if (e.key !== "Escape") return;
    if (this._confirmCallback) {
      e.stopPropagation();
      this._hideConfirm();
      return;
    }
    if (this._slideOpen) {
      e.stopPropagation();
      this._closeSlide();
    }
  }

  _switchTab(tab) {
    this._resetCoverDraft();
    this._resetEditDrafts();
    this._activeTab = tab;
    this._selectedCover = null;
    this._slideOpen = false;
    this._expandedRule = null;
    this._editingFacade = null;
    this._addingCover = false;
    this._addingFacade = false;
    this._addingScenario = false;
    this._editingScenario = null;
    this._logEntries = null;
    if (this._isLiveTab()) {
      this._startLiveRefresh();
    } else {
      this._stopLiveRefresh();
    }
    this._stopCondPreview();
    this._render();
  }

  /* ---------- Click delegation ---------- */
  _handleClick(e) {
    // Tab clicks
    const tabBtn = e.target.closest("[data-tab]");
    if (tabBtn) {
      this._switchTab(tabBtn.dataset.tab);
      return;
    }

    // Route by data-action
    const actionEl = e.target.closest("[data-action]");
    if (!actionEl) return;
    const action = actionEl.dataset.action;

    switch (action) {
      case "toggle-menu":
        // The event Home Assistant's main layout listens for
        this.dispatchEvent(new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true }));
        break;
      case "retry": this._loadConfig(); break;
      case "cover-add-start": this._addingCover = true; this._render(); break;
      case "cover-sort": this._onCoverSortClick(actionEl.dataset.sort); break;
      case "cover-add-cancel": this._addingCover = false; this._render(); break;
      case "cover-add": this._onCoverAdd(); break;
      case "cover-resume": this._onCoverResume(actionEl.dataset.id); break;
      case "cover-delete":
        this._coverRemovePending = !this._coverRemovePending;
        this._coverSaveError = "";
        this._render();
        break;
      case "cover-save": this._onCoverSave(); break;
      case "cover-discard":
        // A field still focused would write its value back while being replaced
        this.shadowRoot.activeElement?.blur();
        this._resetCoverDraft();
        this._render();
        break;
      case "select-cover":
        this._resetCoverDraft();
        this._selectedCover = actionEl.dataset.id;
        this._slideOpen = true;
        this._expandedSections = { base: true, sensors: true, advanced: false, tilt: false };
        this._render();
        // Move focus into the slide-out so Tab order continues inside the dialog
        setTimeout(() => this.shadowRoot.querySelector(".slide-header .btn-icon")?.focus(), 0);
        break;
      case "goto-rule": {
        e.preventDefault();
        e.stopPropagation();
        const ruleId = actionEl.dataset.ruleId;
        this._activeTab = "rules";
        this._slideOpen = false;
        this._selectedCover = null;
        this._resetCoverDraft();
        this._resetEditDrafts();
        this._expandedRule = null;
        this._startLiveRefresh();
        this._render();
        this._highlightRule(ruleId);
        break;
      }
      case "close-slide":
        if (e.target === actionEl || actionEl.classList.contains("btn-icon")) this._closeSlide();
        break;
      case "toggle-section":
        this._expandedSections[actionEl.dataset.section] = !this._expandedSections[actionEl.dataset.section];
        this._render();
        break;
      case "settings-section": {
        this._activeSettingsSection = actionEl.dataset.section;
        this._editingFacade = null;
        this._addingFacade = false;
        this._render();
        // Re-render resets the mobile pill strip to the start; center the active pill
        const nav = this.shadowRoot.querySelector(".settings-nav");
        const activeBtn = nav && nav.querySelector(".settings-nav-btn.active");
        if (activeBtn && nav.scrollWidth > nav.clientWidth) {
          const navRect = nav.getBoundingClientRect();
          const btnRect = activeBtn.getBoundingClientRect();
          nav.scrollLeft += btnRect.left - navRect.left - (navRect.width - btnRect.width) / 2;
        }
        break;
      }
      case "rotate-by": {
        const input = this.shadowRoot.querySelector("#house-rotation-input");
        if (!input) break;
        const setRaw = actionEl.dataset.set;
        if (setRaw !== undefined) {
          input.value = parseFloat(setRaw);
        } else {
          const cur = parseFloat(input.value);
          const base = Number.isFinite(cur) ? cur : 0;
          const delta = parseFloat(actionEl.dataset.delta || "0");
          let next = base + delta;
          // Compass bearing, 0..360
          next = ((next % 360) + 360) % 360;
          input.value = next;
        }
        input.dispatchEvent(new Event("input", { bubbles: true }));
        break;
      }
      case "facade-add-start": this._addingFacade = true; this._render(); break;
      case "facade-add-cancel": this._addingFacade = false; this._render(); break;
      case "facade-edit": this._editingFacade = actionEl.dataset.id; this._render(); break;
      case "facade-edit-cancel": this._editingFacade = null; this._render(); break;
      case "day-toggle": this._onDayToggle(actionEl); break;
      case "rule-operator":
        // Stored with the Save button of the rule, like the other fields
        actionEl.parentElement.querySelectorAll(".op-btn").forEach(b => {
          b.classList.toggle("selected", b === actionEl);
          b.setAttribute("aria-pressed", String(b === actionEl));
        });
        break;
      case "multiselect-toggle": this._onMultiselectToggle(actionEl); break;
      case "facade-cover-toggle": actionEl.classList.toggle("selected"); break;
      case "facade-add-save": this._onFacadeAddSave(actionEl); break;
      case "facade-edit-save": this._onFacadeEditSave(actionEl); break;
      case "facade-delete": this._onFacadeDelete(actionEl.dataset.id); break;
      case "rule-expand":
        this._ruleDraft = null;
        this._expandedRule = this._expandedRule === actionEl.dataset.id ? null : actionEl.dataset.id;
        this._render();
        if (this._expandedRule) this._startCondPreview(); else this._stopCondPreview();
        break;
      case "rule-delete": this._onRuleDelete(actionEl.dataset.id); break;
      case "rule-duplicate": this._onRuleDuplicate(actionEl.dataset.id); break;
      case "rule-save": this._onRuleSave(actionEl.dataset.id); break;
      case "rule-delete-condition": this._onRuleDeleteCondition(actionEl.dataset.rule, actionEl.dataset.idx); break;
      case "rule-facade-toggle":
      case "rule-cover-toggle":
        actionEl.classList.toggle("selected");
        this._refreshCoverPosRows(actionEl.dataset.rule);
        break;
      case "rule-add-start": this._startNewRule(); break;
      case "rule-run": this._onRuleRun(actionEl.dataset.id, actionEl.dataset.check === "1"); break;
      case "rule-add-cancel": this._cancelNewRule(); break;
      case "scenario-add-start": this._addingScenario = true; this._render(); break;
      case "scenario-add-cancel": this._addingScenario = false; this._render(); break;
      case "scenario-edit": this._editingScenario = actionEl.dataset.id; this._render(); break;
      case "scenario-edit-cancel": this._editingScenario = null; this._render(); break;
      case "scenario-activate": this._onScenarioActivate(actionEl.dataset.id); break;
      case "scenario-add-save": this._onScenarioAddSave(actionEl); break;
      case "scenario-rules-save": this._onScenarioRulesSave(actionEl.dataset.id); break;
      case "scenario-rules-cancel":
        delete this._scenarioDrafts[actionEl.dataset.id];
        this._render();
        break;
      case "scenario-edit-save": this._onScenarioEditSave(actionEl); break;
      case "scenario-delete": this._onScenarioDelete(actionEl.dataset.id); break;
      case "scenario-icon-pick": this._onScenarioIconPick(actionEl); break;
      case "settings-save": this._onSettingsSave(); break;
      case "accent-theme": this._setAccentDraft(""); break;
      case "shade-pick": this._setShadeDraft(actionEl.dataset.shade); break;
      case "backup-export": this._onBackupExport(); break;
      case "backup-import": { const fi = this.shadowRoot.querySelector('[data-action="backup-file"]'); if (fi) fi.click(); break; }
      case "backup-file": this._onBackupFileSelected(actionEl); break;
      case "log-filter":
        this._logFilter = actionEl.dataset.filter || null;
        this._render();
        break;
      case "log-clear":
        this._showConfirm(this._t("log_clear_confirm"), async () => {
          await this._ws("shutter_matic/log/clear");
          this._logEntries = [];
          this._render();
        });
        break;
      case "confirm-ok":
        if (this._confirmCallback) this._confirmCallback();
        this._hideConfirm();
        break;
      case "confirm-cancel":
        if (e.target === actionEl) this._hideConfirm();
        break;
    }
  }

  _coverNumber(text) {
    const n = text === "" ? NaN : Number(text);
    return Number.isFinite(n) ? n : null;
  }

  /* ---------- Change delegation ---------- */
  _handleChange(e) {
    const el = e.target;

    if (el.matches("[data-cover-slider]")) {
      this._onCoverSliderChange(el);
      return;
    }

    // Master toggle
    if (el.matches('[data-action="accent-pick"]')) {
      this._setAccentDraft(el.value);
      return;
    }
    if (el.matches('[data-action="master-toggle"]')) {
      this._onMasterToggle(el.checked);
      return;
    }
    // Automation switch of a card, applied at once
    if (el.matches('[data-action="cover-auto"]')) {
      this._onCoverAuto(el);
      return;
    }

    // Cover settings only change the draft, Save writes them
    if (el.matches('[data-action="cover-toggle"]')) {
      this._setCoverDraft(el.dataset.field, el.checked);
      return;
    }
    if (el.matches('[data-action="cover-select"], [data-action="cover-input"]')) {
      let value = el.value === "" ? null : el.value;
      // Position fields: clamp to 0-100, empty = null (global fallback)
      if (POSITION_FIELDS.has(el.dataset.field)) {
        value = this._parsePos(el.value, null);
        el.value = value === null ? "" : String(value);
      } else if (el.type === "number") {
        value = this._coverNumber(el.value);
      }
      this._setCoverDraft(el.dataset.field, value);
      return;
    }

    // Rule enabled toggle
    if (el.matches('[data-action="cover-sort-select"]')) {
      this._onCoverSortClick(el.value);
      return;
    }
    if (el.matches('[data-action="rule-shortcut-select"]')) {
      this._onRuleSwitch(el.dataset.id, "shortcut", el.value);
      return;
    }
    if (el.matches('[data-action="rule-toggle-enabled"]')) {
      this._onRuleSwitch(el.dataset.id, "enabled", el.checked);
      return;
    }
    // The rule being written: only the draft changes, Save creates it
    if (el.matches('[data-action="rule-new-enabled"]')) {
      if (this._ruleDraft?.id === NEW_RULE_ID) this._ruleDraft.enabled = el.checked;
      return;
    }

    // Add condition type selector
    if (el.matches('[data-action="rule-add-condition-type"]')) {
      this._onRuleAddCondition(el.dataset.rule, el.value);
      return;
    }

    // Condition param change
    if (el.matches('[data-action="cond-param"]')) {
      this._updateConditionParam(el);
      return;
    }

    // Backup file selected
    if (el.matches('[data-action="backup-file"]')) {
      this._onBackupFileSelected(el);
      return;
    }

    // Scenario rule toggle
    if (el.matches('[data-action="scenario-rule-toggle"]')) {
      this._onScenarioRuleToggle(el);
      return;
    }
  }

  /* ---------- Input delegation ---------- */
  _handleInput(e) {
    const el = e.target;

    // Enables Save while typing; position fields are clamped on change
    if (el.matches('input[type="number"][data-action="cover-input"]')) {
      this._setCoverDraft(el.dataset.field, this._coverNumber(el.value));
      return;
    }

    if (el.matches("[data-cover-slider]")) {
      this._onCoverSliderInput(el);
      return;
    }

    // Condition param input (live update local state)
    if (el.matches('[data-action="cond-param"]')) {
      this._updateConditionParam(el);
      return;
    }

    if (el.matches("[data-facade-field]")) {
      this._onFacadeFieldInput(el);
      return;
    }

    if (el.matches("[data-house-side-width]")) {
      this._updateHouseSideTable();
      return;
    }

    // Live compass update
    if (el.id === "house-rotation-input") {
      const parsed = parseFloat(el.value);
      // The field holds the bearing of the living area, the drawing wants the rotation
      const val = (Number.isFinite(parsed) ? parsed : 180) - 180;
      const svg = this.shadowRoot.querySelector("#compass-svg");
      if (svg && svg.parentElement) {
        svg.parentElement.innerHTML = this._renderCompassSVG(val);
      }
      this._updateHouseSideTable();
      return;
    }
  }

  /* ---------- Drag delegation ---------- */
  _handleDragStart(e) {
    const row = e.target.closest('[data-action="rule-drag"]');
    if (!row) return;
    this._dragRuleId = row.dataset.ruleId;
    row.classList.add("dragging");
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", row.dataset.ruleId);
  }

  _handleDragEnd(e) {
    const row = e.target.closest('[data-action="rule-drag"]');
    if (!row) return;
    this._dragRuleId = null;
    this._dragOverId = null;
    this.shadowRoot.querySelectorAll(".rule-row").forEach(r => {
      r.classList.remove("dragging");
      r.classList.remove("drag-over");
    });
  }

  _handleDragOver(e) {
    const row = e.target.closest('[data-action="rule-drag"]');
    if (!row) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (row.dataset.ruleId !== this._dragRuleId) {
      this._dragOverId = row.dataset.ruleId;
      this.shadowRoot.querySelectorAll(".rule-row").forEach(r => r.classList.remove("drag-over"));
      row.classList.add("drag-over");
    }
  }

  _handleDragLeave(e) {
    const row = e.target.closest('[data-action="rule-drag"]');
    if (row) row.classList.remove("drag-over");
  }

  async _handleDrop(e) {
    const row = e.target.closest('[data-action="rule-drag"]');
    if (!row) return;
    e.preventDefault();
    row.classList.remove("drag-over");
    const draggedId = e.dataTransfer.getData("text/plain");
    const targetId = row.dataset.ruleId;
    if (draggedId && targetId && draggedId !== targetId) {
      const rules = this._config.rules || {};
      const sorted = Object.values(rules).sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
      const ids = sorted.map(r => r.id);
      const fromIdx = ids.indexOf(draggedId);
      const toIdx = ids.indexOf(targetId);
      if (fromIdx !== -1 && toIdx !== -1) {
        ids.splice(fromIdx, 1);
        ids.splice(toIdx, 0, draggedId);
        try {
          const result = await this._ws("shutter_matic/rule/reorder", { rule_ids: ids });
          this._updateConfigFromResult(result);
        } catch (err) { console.error(err); }
      }
    }
    this._dragRuleId = null;
    this._dragOverId = null;
  }

  /* ---------- House compass drag-rotation ---------- */
  _handleHouseDragStart(e) {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const target = e.target.closest('[data-action="house-drag-start"]');
    if (!target) return;
    e.preventDefault();
    const svg = this.shadowRoot.querySelector("#compass-svg");
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const vb = (svg.getAttribute("viewBox") || "0 0 280 288").split(" ").map(parseFloat);
    const compassCxLogical = 140; // matches _renderCompassSVG cx/cy
    const compassCyLogical = 140;
    const cxPx = rect.left + (compassCxLogical / vb[2]) * rect.width;
    const cyPx = rect.top + (compassCyLogical / vb[3]) * rect.height;
    this._houseDragState = { cxPx, cyPx };
    target.style.cursor = "grabbing";
    this._houseDragMoveBound = (ev) => this._handleHouseDragMove(ev);
    this._houseDragEndBound = (ev) => this._handleHouseDragEnd(ev);
    window.addEventListener("pointermove", this._houseDragMoveBound);
    window.addEventListener("pointerup", this._houseDragEndBound);
    window.addEventListener("pointercancel", this._houseDragEndBound);
  }

  _handleHouseDragMove(e) {
    if (!this._houseDragState) return;
    e.preventDefault();
    const { cxPx, cyPx } = this._houseDragState;
    const dx = e.clientX - cxPx;
    const dy = e.clientY - cyPx;
    // The thick line follows the pointer: atan2(dy, dx) is 0 for the +x axis
    // (east), so add 90° to get the compass bearing of the pointer.
    let bearing = Math.atan2(dy, dx) * 180 / Math.PI + 90;
    if (e.shiftKey) {
      bearing = Math.round(bearing / 45) * 45;
    } else {
      bearing = Math.round(bearing * 2) / 2; // 0.5° steps
    }
    bearing = ((bearing % 360) + 360) % 360;
    // The drawing starts with the thick line at the bottom (south)
    const angle = bearing - 180;
    // Update transform inline (avoid full SVG re-render during drag)
    const houseG = this.shadowRoot.querySelector("#compass-house");
    if (houseG) {
      houseG.setAttribute("transform", `rotate(${angle}, 140, 140)`);
    }
    const degLabel = this.shadowRoot.querySelector("#compass-degree-label");
    if (degLabel) degLabel.textContent = `${bearing}°`;
    const input = this.shadowRoot.querySelector("#house-rotation-input");
    if (input) input.value = bearing;
    this._updateHouseSideTable();
  }

  _removeHouseDragListeners() {
    this._houseDragState = null;
    if (this._houseDragMoveBound) {
      window.removeEventListener("pointermove", this._houseDragMoveBound);
      window.removeEventListener("pointerup", this._houseDragEndBound);
      window.removeEventListener("pointercancel", this._houseDragEndBound);
      this._houseDragMoveBound = null;
      this._houseDragEndBound = null;
    }
  }

  _handleHouseDragEnd(e) {
    if (!this._houseDragState) return;
    this._removeHouseDragListeners();
    const houseG = this.shadowRoot.querySelector("#compass-house");
    if (houseG) houseG.style.cursor = "grab";
    // Trigger the existing live-update path so facade arcs etc. re-render.
    const input = this.shadowRoot.querySelector("#house-rotation-input");
    if (input) input.dispatchEvent(new Event("input", { bubbles: true }));
  }

  /* ---------- Action handlers ---------- */
  async _onCoverAuto(el) {
    try {
      const result = await this._ws("shutter_matic/cover/update", { entity_id: el.dataset.id, auto_enabled: el.checked });
      this._updateConfigFromResult(result);
    } catch (e) {
      console.error(e);
      el.checked = !el.checked;
    }
  }

  async _onCoverResume(entityId) {
    try {
      const result = await this._ws("shutter_matic/cover/resume", { entity_id: entityId });
      this._updateConfigFromResult(result);
    } catch (e) { console.error(e); }
  }

  async _onCoverAdd() {
    const select = this.shadowRoot.querySelector("#cover-add-select");
    if (!select) return;
    const ids = Array.from(select.selectedOptions).map(o => o.value);
    if (ids.length === 0) return;
    try {
      const result = await this._ws("shutter_matic/cover/add", { entity_ids: ids });
      this._addingCover = false;
      this._updateConfigFromResult(result);
      this._showToast();
    } catch (e) { console.error(e); }
  }

  async _onFacadeAddSave(btn) {
    const form = btn.closest(".inline-form");
    if (!form) return;
    const name = form.querySelector('[data-facade-field="name"]')?.value || "";
    if (!name.trim()) return;
    const side = form.querySelector('[data-facade-field="mode"]:checked')?.value === "side"
      ? (form.querySelector('[data-facade-field="side"]')?.value || "living") : "";
    const azStart = (() => { const v = form.querySelector('[data-facade-field="azimuth_start"]')?.value; return v !== "" && v != null ? parseFloat(v) : 135; })();
    const azEnd = (() => { const v = form.querySelector('[data-facade-field="azimuth_end"]')?.value; return v !== "" && v != null ? parseFloat(v) : 225; })();
    const minElev = (() => { const v = form.querySelector('[data-facade-field="min_elevation"]')?.value; return v !== "" && v != null ? parseFloat(v) : 0; })();
    const coverIds = [];
    form.querySelectorAll('[data-action="facade-cover-toggle"].selected').forEach(b => coverIds.push(b.dataset.cover));
    try {
      const result = await this._ws("shutter_matic/facade/add", {
        name: name.trim(), side, direction: side ? undefined : "custom", azimuth_start: azStart, azimuth_end: azEnd, min_elevation: minElev, cover_ids: coverIds
      });
      this._addingFacade = false;
      this._updateConfigFromResult(result);
    } catch (e) { console.error(e); }
  }

  _onFacadeEditSave(btn) {
    const facadeId = btn.dataset.id;
    const form = btn.closest(".inline-form");
    if (!form) return;
    const name = form.querySelector('[data-facade-field="name"]')?.value || "";
    if (!name.trim()) return;
    const side = form.querySelector('[data-facade-field="mode"]:checked')?.value === "side"
      ? (form.querySelector('[data-facade-field="side"]')?.value || "living") : "";
    const azStart = (() => { const v = form.querySelector('[data-facade-field="azimuth_start"]')?.value; return v !== "" && v != null ? parseFloat(v) : 135; })();
    const azEnd = (() => { const v = form.querySelector('[data-facade-field="azimuth_end"]')?.value; return v !== "" && v != null ? parseFloat(v) : 225; })();
    const minElev = (() => { const v = form.querySelector('[data-facade-field="min_elevation"]')?.value; return v !== "" && v != null ? parseFloat(v) : 0; })();
    const coverIds = [];
    form.querySelectorAll('[data-action="facade-cover-toggle"].selected').forEach(b => coverIds.push(b.dataset.cover));
    this._confirmSave(this._t("facade_save_confirm").replace("{name}", name.trim()), "shutter_matic/facade/update", {
      facade_id: facadeId, name: name.trim(), side, direction: side ? undefined : "custom", azimuth_start: azStart, azimuth_end: azEnd, min_elevation: minElev, cover_ids: coverIds
    }, () => { this._editingFacade = null; });
  }

  _onFacadeDelete(facadeId) {
    this._showConfirm(this._t("confirm_delete"), async () => {
      try {
        const result = await this._ws("shutter_matic/facade/delete", { facade_id: facadeId });
        this._updateConfigFromResult(result);
      } catch (e) { console.error(e); }
    });
  }

  // A switch of the rule row applies at once, an open draft of the rule follows
  async _onRuleSwitch(ruleId, field, checked) {
    try {
      const result = await this._ws("shutter_matic/rule/update", { rule_id: ruleId, [field]: checked });
      if (this._ruleDraft?.id === ruleId) this._ruleDraft[field] = checked;
      this._updateConfigFromResult(result);
    } catch (e) { console.error(e); }
  }

  // Run by hand. A dry run asks the backend which covers would move, so the
  // dialog lists exactly those, and the ones left out with the reason.
  async _onRuleRun(ruleId, check = false) {
    const rule = (this._config.rules || {})[ruleId];
    if (!rule) return;
    let run;
    try {
      run = (await this._ws("shutter_matic/rule/run", { rule_id: ruleId, check_conditions: check, dry_run: true }))?.run;
    } catch (e) {
      console.error(e);
      alert(this._t("rule_run_failed") + (e?.message || e));
      return;
    }
    const nameOf = (entityId) => this._config.covers?.[entityId]?.name || entityId;
    const skipped = Object.entries(run?.skipped || {}).map(([entityId, reason]) =>
      ({ name: nameOf(entityId), value: this._t("rule_run_reason_" + reason), muted: true }));
    const moving = (run?.applied || []).map(entityId => {
      const position = rule.cover_positions?.[entityId]?.position ?? rule.target_position;
      return { name: nameOf(entityId), value: `\u2192 ${this._num(position)}%` };
    });
    if (!moving.length) {
      alert(skipped.length ? `${this._t("rule_run_skipped")}\n${skipped.map(row => `${row.name}: ${row.value}`).join("\n")}` : this._t("rule_run_no_covers"));
      return;
    }
    const minutes = this._num(this._config.settings?.pause_duration, 0);
    const targets = (run.applied || []).map(entityId => this._config.covers?.[entityId]);
    const ownDuration = targets.some(c => c && c.pause_duration != null && c.pause_duration !== minutes);
    let pauseLine = minutes > 0 ? this._t("rule_run_pause_timed").replace("{minutes}", minutes) : this._t("rule_run_pause_event");
    if (ownDuration) pauseLine = this._t("rule_run_pause_own");
    const lines = [this._t(check ? "rule_run_hint_with" : "rule_run_hint_without"), pauseLine];
    if (this._ruleDraft?.id === ruleId && JSON.stringify(this._ruleDraft) !== JSON.stringify(rule)) {
      lines.push(this._t("rule_run_unsaved"));
    }
    const title = this._t(check ? "rule_run_title_with" : "rule_run_title_without").replace("{name}", rule.name);
    // The words that say whether the rule is checked get the colour of the buttons
    const mode = this._esc(this._t(check ? "rule_run_mode_with" : "rule_run_mode_without"));
    const titleHtml = this._esc(title).replace(mode, `<span class="confirm-mode-${check ? "with" : "without"}">${mode}</span>`);
    this._showConfirm(title,
      () => this._runRule(ruleId, check),
      { okLabel: this._t("rule_run"), okClass: check ? "btn-success" : "btn-warning",
        cancelClass: check ? "btn-outline-success" : "btn-outline-warning", messageHtml: titleHtml, lines,
        table: [...moving, ...skipped], tableHead: [this._t("rule_run_col_cover"), this._t("rule_run_col_result")] });
  }

  async _runRule(ruleId, check = false) {
    try {
      const result = await this._ws("shutter_matic/rule/run", { rule_id: ruleId, check_conditions: check });
      this._updateConfigFromResult(result);
      const skipped = Object.entries(result?.run?.skipped || {});
      if (!skipped.length) return;
      const names = skipped.map(([entityId, reason]) =>
        `${this._config.covers?.[entityId]?.name || entityId}: ${this._t("rule_run_reason_" + reason)}`);
      alert(`${this._t("rule_run_skipped")}\n${names.join("\n")}`);
    } catch (e) {
      console.error(e);
      alert(this._t("rule_run_failed") + (e?.message || e));
    }
  }

  async _onRuleDuplicate(ruleId) {
    const rule = (this._config.rules || {})[ruleId];
    if (!rule) return;
    const before = new Set(Object.keys(this._config.rules || {}));
    try {
      const result = await this._ws("shutter_matic/rule/duplicate", {
        rule_id: ruleId,
        name: `${rule.name} ${this._t("rule_copy_suffix")}`,
      });
      // Open the copy right away; it starts disabled, ready to be adapted
      const newId = Object.keys(result?.rules || {}).find(id => !before.has(id));
      if (newId) this._expandedRule = newId;
      this._updateConfigFromResult(result);
      if (newId) {
        this._startCondPreview();
        this._highlightRule(newId);
      }
    } catch (e) { console.error(e); }
  }

  // Scroll to a rule row and pulse it once the current render has settled
  _highlightRule(ruleId) {
    setTimeout(() => {
      if (!ruleId) return;
      const rEl = this.shadowRoot.querySelector('.rule-row[data-rule-id="' + CSS.escape(ruleId) + '"]');
      if (!rEl) return;
      rEl.scrollIntoView({ behavior: "smooth", block: "center" });
      rEl.classList.add("rule-highlight");
      setTimeout(() => rEl.classList.remove("rule-highlight"), 2000);
    }, 60);
  }

  _onRuleDelete(ruleId) {
    this._showConfirm(this._t("confirm_delete"), async () => {
      try {
        const result = await this._ws("shutter_matic/rule/delete", { rule_id: ruleId });
        this._expandedRule = null;
        this._updateConfigFromResult(result);
      } catch (e) { console.error(e); }
    });
  }

  _onRuleSave(ruleId) {
    const data = this._collectRuleEditorData(this.shadowRoot, ruleId);
    if (!data) return;
    if (!data.name) {
      alert(this._t("rule_name_required"));
      return;
    }
    const isNew = ruleId === NEW_RULE_ID;
    const lines = [];
    const enabled = isNew ? this._ruleDraft?.enabled !== false : (this._config.rules || {})[ruleId]?.enabled;
    if (enabled) lines.push(this._t("rule_save_applies"));
    const unassigned = !data.facade_ids.length && !data.cover_ids.length;
    if (unassigned && !data.conditions.length) {
      lines.length = 0;
      lines.push(this._t("rule_warn_matches_none"));
    } else if (!data.conditions.length) {
      lines.push(this._t("rule_warn_no_conditions"));
    } else if (unassigned) {
      lines.push(this._t("rule_warn_all_covers"));
    }
    const { rule_id, ...fields } = data;
    if (isNew) fields.enabled = enabled;
    this._confirmSave(
      this._t("rule_save_confirm").replace("{name}", data.name),
      isNew ? "shutter_matic/rule/add" : "shutter_matic/rule/update",
      isNew ? fields : data,
      () => {
        this._ruleDraft = null;
        if (isNew) {
          this._expandedRule = null;
          this._stopCondPreview();
        }
      },
      lines,
    );
  }

  // Adding and removing conditions changes the draft only
  _onRuleAddCondition(ruleId, condType) {
    if (!condType) return;
    this._syncRuleDraft();
    const rule = this._editableRule(ruleId);
    if (!rule) return;
    const paramDefs = CONDITION_PARAMS[condType] || [];
    const params = {};
    for (const p of paramDefs) if (!p.optional) params[p.key] = p.default;
    rule.conditions = [...(rule.conditions || []), { type: condType, params: JSON.parse(JSON.stringify(params)) }];
    this._render();
    this._refreshCondPreview();
  }

  _onRuleDeleteCondition(ruleId, idx) {
    this._syncRuleDraft();
    const rule = this._editableRule(ruleId);
    if (!rule || !rule.conditions) return;
    const idxInt = parseInt(idx, 10);
    if (!Number.isFinite(idxInt)) return;
    rule.conditions = rule.conditions.filter((_, i) => i !== idxInt);
    this._render();
    this._refreshCondPreview();
  }

  _updateConditionParam(el) {
    const ruleId = el.dataset.rule;
    const idx = parseInt(el.dataset.idx, 10);
    const key = el.dataset.key;
    const rule = this._editableRule(ruleId);
    if (rule && rule.conditions && rule.conditions[idx]) {
      if (!rule.conditions[idx].params) rule.conditions[idx].params = {};
      let val = el.value;
      if (el.type === "number") val = Number(val);
      if (key === "duration" && !(val > 0)) delete rule.conditions[idx].params[key];
      else rule.conditions[idx].params[key] = val;
      const preview = this.shadowRoot.querySelector(`[data-cond-window="${idx}"]`);
      if (preview && this._isSunAfter(rule.conditions[idx])) preview.textContent = this._sunWindowText(rule.conditions[idx]);
    }
  }

  _onDayToggle(el) {
    const ruleId = el.dataset.rule;
    const idx = parseInt(el.dataset.idx, 10);
    const key = el.dataset.key;
    const day = el.dataset.day;
    const rule = this._editableRule(ruleId);
    if (rule && rule.conditions && rule.conditions[idx]) {
      if (!rule.conditions[idx].params) rule.conditions[idx].params = {};
      let days = rule.conditions[idx].params[key];
      if (!Array.isArray(days)) days = [];
      if (days.includes(day)) {
        days = days.filter(d => d !== day);
      } else {
        days.push(day);
      }
      rule.conditions[idx].params[key] = days;
      el.classList.toggle("selected");
    }
  }

  _onMultiselectToggle(el) {
    const ruleId = el.dataset.rule;
    const idx = parseInt(el.dataset.idx, 10);
    const key = el.dataset.key;
    const val = el.dataset.val;
    const rule = this._editableRule(ruleId);
    if (rule && rule.conditions && rule.conditions[idx]) {
      if (!rule.conditions[idx].params) rule.conditions[idx].params = {};
      let arr = rule.conditions[idx].params[key];
      if (!Array.isArray(arr)) arr = arr ? [arr] : [];
      if (arr.includes(val)) {
        arr = arr.filter(v => v !== val);
      } else {
        arr.push(val);
      }
      rule.conditions[idx].params[key] = arr;
      el.classList.toggle("selected");
    }
  }

  async _onScenarioActivate(scenarioId) {
    try {
      const result = await this._ws("shutter_matic/scenario/update", { scenario_id: scenarioId, activate: true });
      this._updateConfigFromResult(result);
    } catch (e) { console.error(e); }
  }

  // Updated in place: a redraw would wipe a form open on another scenario
  _onScenarioRuleToggle(el) {
    const { scenario: scenarioId, rule: ruleId } = el.dataset;
    const scenario = (this._config.scenarios || {})[scenarioId];
    if (!scenario) return;
    const saved = scenario.rules_disabled || [];
    const disabled = (this._scenarioDrafts[scenarioId] || saved).filter(id => id !== ruleId);
    if (!el.checked) disabled.push(ruleId);
    const dirty = disabled.length !== saved.length || disabled.some(id => !saved.includes(id));
    if (dirty) this._scenarioDrafts[scenarioId] = disabled;
    else delete this._scenarioDrafts[scenarioId];
    el.closest(".sc-rule-row")?.querySelector("span")?.classList.toggle("sc-rule-disabled", !el.checked);
    const footer = el.closest(".scenario-card")?.querySelector(".sc-footer");
    if (footer) footer.hidden = !dirty;
  }

  _onScenarioRulesSave(scenarioId) {
    const scenario = (this._config.scenarios || {})[scenarioId];
    const disabled = this._scenarioDrafts[scenarioId];
    if (!scenario || !disabled) return;
    this._confirmSave(this._t("scenario_save_confirm").replace("{name}", scenario.name), "shutter_matic/scenario/update",
      { scenario_id: scenarioId, rules_disabled: [...disabled] }, () => { delete this._scenarioDrafts[scenarioId]; });
  }

  _onScenarioIconPick(btn) {
    const form = btn.closest(".inline-form");
    if (!form) return;
    const icon = btn.dataset.icon || "";
    const hidden = form.querySelector('[data-scenario-field="icon"]');
    if (hidden) hidden.value = icon;
    const custom = form.querySelector('[data-scenario-icon-custom]');
    if (custom) custom.value = "";
    form.querySelectorAll('[data-action="scenario-icon-pick"]').forEach(el => {
      el.classList.toggle("selected", el === btn);
    });
  }

  _readScenarioIcon(form, fallback) {
    const custom = form.querySelector('[data-scenario-icon-custom]')?.value || "";
    if (custom.trim()) return custom.trim();
    const picked = form.querySelector('[data-scenario-field="icon"]')?.value || "";
    return picked.trim() || fallback;
  }

  async _onScenarioAddSave(btn) {
    const form = btn.closest(".inline-form");
    if (!form) return;
    const name = form.querySelector('[data-scenario-field="name"]')?.value || "";
    if (!name.trim()) return;
    const icon = this._readScenarioIcon(form, "mdi:home");
    try {
      const result = await this._ws("shutter_matic/scenario/add", { name: name.trim(), icon: icon });
      this._addingScenario = false;
      this._updateConfigFromResult(result);
    } catch (e) { console.error(e); }
  }

  _onScenarioEditSave(btn) {
    const scenarioId = btn.dataset.id;
    const form = btn.closest(".inline-form");
    if (!form) return;
    const name = form.querySelector('[data-scenario-field="name"]')?.value || "";
    if (!name.trim()) return;
    const icon = this._readScenarioIcon(form, "mdi:home");
    this._confirmSave(this._t("scenario_save_confirm").replace("{name}", name.trim()), "shutter_matic/scenario/update",
      { scenario_id: scenarioId, name: name.trim(), icon: icon }, () => { this._editingScenario = null; });
  }

  _onScenarioDelete(scenarioId) {
    this._showConfirm(this._t("confirm_delete"), async () => {
      try {
        const result = await this._ws("shutter_matic/scenario/delete", { scenario_id: scenarioId });
        this._updateConfigFromResult(result);
      } catch (e) { console.error(e); }
    });
  }

  async _onMasterToggle(checked) {
    try {
      const result = await this._ws("shutter_matic/settings/update", { enabled: checked });
      this._updateConfigFromResult(result);
    } catch (e) { console.error(e); }
  }

  _onSettingsSave() {
    const data = {};
    this.shadowRoot.querySelectorAll("[data-settings-field]").forEach(input => {
      const field = input.dataset.settingsField;
      let val;
      if (input.type === "checkbox") {
        val = input.checked;
      } else if (POSITION_FIELDS.has(field)) {
        // Tilt: empty = no tilt control; lock/vent position is required, empty keeps the stored value
        const fallback = field.endsWith("_tilt_position") ? null : this._config?.settings?.[field] ?? null;
        val = this._parsePos(input.value, fallback);
        input.value = val === null ? "" : String(val);
      } else if (field === "slider_step") {
        // Whole number from 1 to 25, empty keeps the stored value
        const entered = parseFloat(input.value);
        val = Number.isFinite(entered) ? Math.min(25, Math.max(1, Math.round(entered))) : this._num(this._config?.settings?.slider_step, 1);
        input.value = String(val);
      } else if (field === "background_shade") {
        val = this._shade(input.value);
      } else if (field === "house_rotation") {
        // The field holds the bearing of the living area, stored is the offset from south
        const entered = parseFloat(input.value);
        const bearing = Number.isFinite(entered) ? ((entered % 360) + 360) % 360 : 180;
        val = bearing - 180;
      } else if (input.type === "number") {
        val = input.value === "" ? null : parseFloat(input.value);
      } else {
        val = input.value.trim() || null;
      }
      data[field] = val;
    });
    // The sides of the house come with the House section
    const sideRows = this.shadowRoot.querySelectorAll("[data-house-side]");
    if (sideRows.length) {
      data.house_sides = {};
      sideRows.forEach(row => {
        const side = { name: row.querySelector("[data-house-side-name]").value.trim() };
        const width = parseFloat(row.querySelector("[data-house-side-width]").value);
        if (Number.isFinite(width)) side.width = Math.min(359, Math.max(1, width));
        data.house_sides[row.dataset.houseSide] = side;
      });
    }
    // Validate comfort range
    if (data.comfort_temp_min != null && data.comfort_temp_max != null && data.comfort_temp_min >= data.comfort_temp_max) {
      alert(this._t("settings_validation_min_max"));
      return;
    }
    this._confirmSave(this._t("settings_save_confirm"), "shutter_matic/settings/update", data);
  }

  async _onBackupExport() {
    try {
      const result = await this._ws("shutter_matic/export", {});
      const json = JSON.stringify(result.data, null, 2);
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "shutter_matic_backup.json";
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error(e);
      alert(this._t("settings_export_error") + ": " + e.message);
    }
  }

  _onBackupFileSelected(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      input.value = "";
      let data;
      try {
        data = JSON.parse(reader.result);
      } catch (e) {
        alert(this._t("settings_import_error") + ": Invalid JSON");
        return;
      }
      if (!confirm(this._t("settings_import_confirm"))) return;
      try {
        const result = await this._ws("shutter_matic/import", { data });
        this._updateConfigFromResult(result);
        this._showToast();
        alert(this._t("settings_import_success"));
      } catch (e) {
        console.error(e);
        alert(this._t("settings_import_error") + ": " + e.message);
      }
    };
    reader.readAsText(file);
  }

  _collectRuleEditorData(root, ruleId) {
    const rule = this._editableRule(ruleId);
    if (!rule) return null;

    // Collect from DOM
    const nameEl = root.querySelector(`[data-action="rule-field"][data-id="${ruleId}"][data-field="name"]`);
    const tpEl = root.querySelector(`[data-action="rule-field"][data-id="${ruleId}"][data-field="target_position"]`);
    const ttpEl = root.querySelector(`[data-action="rule-field"][data-id="${ruleId}"][data-field="target_tilt_position"]`);
    const opEl = root.querySelector(`[data-action="rule-operator"][data-rule="${ruleId}"].selected`);

    const name = nameEl ? nameEl.value.trim() : rule.name;
    const tp = this._parsePos(tpEl?.value, rule.target_position);
    const ttp = this._parsePos(ttpEl?.value, null);
    const op = opEl ? opEl.dataset.op : rule.condition_operator;

    // Collect selected facades
    const facadeIds = [];
    root.querySelectorAll(`[data-action="rule-facade-toggle"][data-rule="${ruleId}"].selected`).forEach(el => {
      facadeIds.push(el.dataset.facade);
    });

    // Collect selected covers
    const coverIds = [];
    root.querySelectorAll(`[data-action="rule-cover-toggle"][data-rule="${ruleId}"].selected`).forEach(el => {
      coverIds.push(el.dataset.cover);
    });

    // Per-cover positions: only rows of covers the rule applies to are kept
    const coverPositions = {};
    root.querySelectorAll(`[data-cover-pos-row][data-rule="${ruleId}"]:not([hidden])`).forEach(row => {
      const entry = {};
      row.querySelectorAll("[data-cover-pos]").forEach(el => {
        const value = this._parsePos(el.value, null);
        if (value !== null) entry[el.dataset.coverPos] = value;
      });
      if (Object.keys(entry).length) coverPositions[row.dataset.coverPosRow] = entry;
    });

    const conditions = (rule.conditions || []).map(c => ({ type: c.type, params: c.params || {} }));

    return {
      rule_id: ruleId,
      name: name,
      target_position: tp,
      target_tilt_position: ttp,
      condition_operator: op,
      facade_ids: facadeIds,
      cover_ids: coverIds,
      cover_positions: coverPositions,
      conditions: conditions
    };
  }

}

customElements.define("shutter-matic-panel", ShutterMaticPanel);
