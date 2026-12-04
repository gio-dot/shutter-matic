# Shutter Matic

**Custom integration for Home Assistant: automated control of covers (shutters, blinds, roller blinds).**

Derivato da [CoverAutomatic](https://github.com/crandler/CoverAutomatic) di crandler, licenza MIT.

This is a personal fork based on CoverAutomatic 1.63.14. It does not follow upstream updates. Current version: **1.1.0**.

> **Use at your own risk.** This is a private hobby project, provided "as is" without warranty or liability. Wrong cover positions can affect the security or climate of your home: test the behaviour on your own installation.

## Features

- **Pause to next event** - after a manual command, a cover can stay paused until its winning rule changes
- **Positions per cover** - one rule can open each cover differently
- **Time schedules** - fixed times or relative to sunrise and sunset, weekdays and workdays
- **Sun-based shading** - react when the sun hits a facade, with entry and exit times per facade
- **Temperature and weather** - indoor and outdoor thresholds, comfort range, weather and solar radiation
- **Any entity as condition** - state and numeric state conditions
- **Scenarios** - switch between modes such as "Summer", "Winter" or "Vacation"
- **Manual override** - automation pauses after a manual command
- **Window and ventilation sensors** - lock or vent positions while a window is open or tilted
- **Wind protection**
- **Motor protection** - minimum position change, minimum time between changes, hysteresis
- **Tilt and inverted covers**
- **Sidebar panel** - all configuration in the UI, in English, German and French
- **Device agnostic** - works with any `cover` entity

## Requirements

- Home Assistant 2026.3.0 or newer
- HACS for the recommended installation
- Existing cover entities

## Installation

### HACS (custom repository)

[![Open your Home Assistant instance and open this repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=gio-dot&repository=shutter-matic&category=integration)

1. Open **HACS**, then the three-dot menu > **Custom repositories**
2. Add `https://github.com/gio-dot/shutter-matic` with type **Integration**
3. Search for **Shutter Matic** and click **Download**
4. Restart Home Assistant
5. Go to **Settings** > **Devices & Services** > **Add Integration** and select **Shutter Matic**

A **Shutter Matic** entry appears in the sidebar.

### Manual

1. Download this repository
2. Copy `custom_components/shutter_matic` into the `config/custom_components/` directory of Home Assistant
3. Restart Home Assistant and add the integration as above

## Migrating from CoverAutomatic

Shutter Matic uses its own domain (`shutter_matic`), so it does not read the data of CoverAutomatic automatically. Do not run both on the same covers.

1. In the CoverAutomatic panel, go to **Settings** and export a backup (JSON).
2. Remove the CoverAutomatic integration and uninstall it.
3. Install and add Shutter Matic.
4. In the Shutter Matic panel, go to **Settings** > **Import** and select the backup.

The activity log and running pauses are not taken over. Services and entities have new names (`shutter_matic.*`, `select.shutter_matic_scenario`): update your automations, dashboards and any rule condition that refers to them.

## Configuration

All configuration is done in the sidebar panel:

1. **Covers** - add the cover entities to manage
2. **Facades** - define the building facades and the house rotation
3. **Rules** - combine conditions (sun, temperature, time, weather, state and more) with a target position; rules can be duplicated
4. **Scenarios** - define modes that disable specific rules
5. **Settings** - sensors, comfort temperatures, pause duration, wind protection and more

When several rules match a cover, the one with the highest priority wins.

### Positions per cover

In the rule editor, **Positions per cover** lists the covers the rule applies to. A value entered there replaces the target position (or tilt position) of the rule for that cover only; an empty field uses the value of the rule. Tilt fields appear for covers with tilt support. Changes are stored with **Save**. When a cover is no longer part of the rule, its own values are dropped on the next save.

## Manual override and pause

When a cover is moved by something other than Shutter Matic (wall switch, remote, another automation, the Home Assistant UI), its automation is paused. The pause duration is set globally in **Settings** and can be overridden per cover.

| Pause duration | Behaviour |
|----------------|-----------|
| 1 - 480 minutes | Automation resumes when the time is over |
| 0 | **Pause to next event**: automation resumes when the winning rule of the cover changes |
| Empty (per cover) | The global value is used |

The default is 10 minutes.

With **pause to next event**:

- The rule winning at the moment of the pause is remembered. The pause ends when a different rule wins, when a rule starts to match, or when none matches any more.
- Any cause counts: time, sun, temperature, weather, an entity state, a scenario change or an edit of the rules. With sensor based rules a pause can therefore end sooner than the next scheduled time.
- The check runs with each update cycle (every 60 seconds, or sooner when a tracked entity changes), not while the master switch is off, and not during the first 120 seconds after a restart.
- The pause survives a restart of Home Assistant.
- The `shutter_matic.pause` and `shutter_matic.pause_all` services follow the same setting.

A pause can always be ended with the **X** button in the panel or with `shutter_matic.resume`.

Example: with only a morning rule (open) and an evening rule (close), a cover that you lower by hand at noon stays where it is until the evening rule takes over.

## Example: heat protection by outdoor temperature

To shade a facade once it gets hot outside, combine two conditions in one rule
(operator **AND**). No extra setting is required — `temperature_above` reads the
global outdoor temperature sensor from **Settings** by default.

1. Set an **outdoor temperature sensor** in Settings.
2. Create a rule, e.g. *"Heat protection South"*:
   - Condition `sun_on_facade` → your south facade
   - Condition `temperature_above` → `28` (°C)
   - Target position → e.g. `30` (partly closed)
3. Optional: give it a higher priority than your everyday daylight rule so it
   wins while the sun is on the facade and it is hot.

The rule closes the cover only while the sun actually hits that facade **and**
the outdoor temperature is above the threshold, and releases it again once
either condition clears.

## Created entities

For each managed cover, the integration creates:

| Entity | Description |
|--------|-------------|
| `switch.*_auto` | Enable/disable automation |
| `sensor.*_status` | Current status (auto/paused/manual/locked/venting/wind_protected). Attributes `rule_name`, `rule_id` and `target_position` show the rule currently in control (empty while paused, manual or protected) |

For each facade:
| Entity | Description |
|--------|-------------|
| `sensor.*_sun` | Sun on facade indicator (on/off) |
| `sensor.*_sun_entry` | Time when sun enters facade today (real sun path at your location) |
| `sensor.*_sun_exit` | Time when sun leaves facade today |

Global:
- `select.shutter_matic_scenario` - Active scenario selector

Note: The integration controls your original cover entities directly. No wrapper entities are created.

## Services

| Service | Description |
|---------|-------------|
| `shutter_matic.pause` | Pause automation for a cover |
| `shutter_matic.resume` | Resume automation for a cover |
| `shutter_matic.pause_all` | Pause all covers |
| `shutter_matic.resume_all` | Resume all covers |
| `shutter_matic.set_scenario` | Set active scenario |
| `shutter_matic.export_config` | Export configuration to YAML |
| `shutter_matic.import_config` | Import configuration from YAML |

## Troubleshooting

Most "bugs" turn out to be one of the safety mechanisms below doing its job. Please check this list before opening an issue.

### Covers don't move right after a Home Assistant restart

By design. After startup, Shutter Matic waits **120 seconds** before applying any positions. This grace period prevents wrong movements while sensors are still reporting incomplete data (e.g. a Zigbee bridge that hasn't reconnected yet). Automation starts on the first scan after the grace period.

### A cover suddenly shows PAUSED

Shutter Matic detected a manual override. See [Manual override and pause](#manual-override-and-pause).

### A rule matches but the cover doesn't move

Check in this order:

1. **Status priority** — WIND_PROTECTED, LOCKED (window open), VENTING (window tilted) and PAUSED all override rule evaluation. The covers table in the panel shows the current status and the winning rule per cover.
2. **Master switch / per-cover automation toggle** — both must be on.
3. **Active scenario** — scenarios can disable specific rules.
4. **Minimum time between changes** — position changes are rate-limited by the configured interval; the move happens on a later scan.

### A sun rule doesn't shade

`sun_on_facade` is comfort-aware: in **HEATING** mode (room below comfort range) shading is blocked to let the sun warm the room. In **NEUTRAL** mode shading additionally requires the solar radiation sensor to be above the threshold (preemptive shading, can be disabled per cover). In **COOLING** mode (room above comfort range) shading always applies.

### Cover is stuck in LOCKED or VENTING

These statuses are derived from the configured window contact sensors: lock = window open (automation fully blocked), vent = window tilted (cover keeps a minimum position). If the sensor itself is `unavailable` or `unknown`, the last derived status is kept for safety — check the sensor, not the integration.

### Panel looks broken or outdated after an update

The panel JS is cache-busted per version, but some browsers hold on to it anyway. Hard-reload the browser (Ctrl/Cmd+Shift+R) or clear the app cache in the HA companion app.

### Enable debug logging

Settings → Devices & Services → **Shutter Matic** → three-dot menu → **Enable debug logging**. Reproduce the issue, then disable debug logging the same way — Home Assistant offers the captured log as a download. Attach it to your bug report together with an export from `shutter_matic.export_config`.

Still stuck? [Open a bug report](https://github.com/gio-dot/shutter-matic/issues/new?template=bug_report.yml) — the form asks for everything needed to help you quickly.

## Privacy

- **Update check:** When the configuration panel is open, it makes an anonymous `GET` request to the public GitHub API (`api.github.com`, hosted in the USA) to read the latest published release tag and show an update hint. No account, token, or personal data is sent; it is a standard unauthenticated request. You can disable this entirely via **Settings → Automation → Check for updates** — with the option off, no outbound request is made. Automation itself never contacts GitHub.
- **Configuration export:** Exported/imported YAML contains your sensor and cover entity IDs. Entity IDs you named after rooms or people (e.g. `cover.bedroom_anna`) may carry a personal reference. Treat export files like any other config backup and store them accordingly.

## Development

```
uv run --all-groups pytest -p no:warnings -p no:unraisableexception
uvx ruff@0.16.10 check custom_components
node --check custom_components/shutter_matic/panel/shutter-matic-panel.js
```

On Windows, two tests of the export path checks fail because they expect Linux paths.

Developed with AI assistance (Claude by Anthropic).

Changes are listed in [CHANGELOG.md](CHANGELOG.md). Entries before 1.0.0 are the history of CoverAutomatic.

## Author

Fork maintained by [@gio-dot](https://github.com/gio-dot). Original work by [crandler](https://github.com/crandler/CoverAutomatic). This is not an official product.

## License

MIT License

Copyright (c) 2026 Sven Eulberg

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
