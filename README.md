<p align="center">
  <img src="custom_components/shutter_matic/brand/logo@2x.png" alt="Shutter Matic logo" width="160">
</p>

<h1 align="center">Shutter Matic</h1>

<p align="center"><strong>Custom integration for Home Assistant: automated control of covers (shutters, blinds, roller blinds).</strong></p>

<p align="center">
  <img src="https://img.shields.io/badge/HACS-Custom-41BDF5?logo=homeassistant&logoColor=white" alt="HACS custom repository">
  <img src="https://img.shields.io/badge/Home%20Assistant-2026.3%2B-03a9f4?logo=homeassistant&logoColor=white" alt="Home Assistant 2026.3+">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green" alt="MIT license"></a>
</p>

Derivato da [CoverAutomatic](https://github.com/crandler/CoverAutomatic) di crandler, licenza MIT.

This is a personal fork based on CoverAutomatic 1.63.14. It does not follow upstream updates. Current version: **1.6.3**.

> **Use at your own risk.** This is a private hobby project, provided "as is" without warranty or liability. Wrong cover positions can affect the security or climate of your home: test the behaviour on your own installation.

## Screenshots

<a href=".github/screenshots/covers-desktop.png"><img src=".github/screenshots/covers-desktop.png" alt="Covers tab with animated cover cards" /></a>

<p align="center"><sub><b>Covers</b> - one card per shutter, with sun, position, temperature, current and next rule; header with sun, weather, solar radiation, workday and active scenario</sub></p>

<table>
  <tr>
    <td width="33%" valign="top">
      <a href=".github/screenshots/rules-desktop.png"><img src=".github/screenshots/rules-desktop.png" alt="Rules" /></a>
      <p align="center"><sub><b>Rules</b> - priority order, active rules and the next event of each one</sub></p>
    </td>
    <td width="33%" valign="top">
      <a href=".github/screenshots/rule-editor.png"><img src=".github/screenshots/rule-editor.png" alt="Rule editor" /></a>
      <p align="center"><sub><b>Rule editor</b> - positions per cover, AND/OR switch, duration after sunset</sub></p>
    </td>
    <td width="33%" valign="top">
      <a href=".github/screenshots/cover-editor.png"><img src=".github/screenshots/cover-editor.png" alt="Cover settings" /></a>
      <p align="center"><sub><b>Cover settings</b> - nothing is written before Save and the confirmation</sub></p>
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <a href=".github/screenshots/scenarios-desktop.png"><img src=".github/screenshots/scenarios-desktop.png" alt="Scenarios" /></a>
      <p align="center"><sub><b>Scenarios</b> - which rules are on in each mode</sub></p>
    </td>
    <td width="33%" valign="top">
      <a href=".github/screenshots/settings-house.png"><img src=".github/screenshots/settings-house.png" alt="Settings - House" /></a>
      <p align="center"><sub><b>Settings - House</b> - house rotation with compass and sun</sub></p>
    </td>
    <td width="33%" valign="top">
      <a href=".github/screenshots/settings-facades.png"><img src=".github/screenshots/settings-facades.png" alt="Settings - Facades" /></a>
      <p align="center"><sub><b>Settings - Facades</b> - sun range and covers of every facade</sub></p>
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <a href=".github/screenshots/settings-automation.png"><img src=".github/screenshots/settings-automation.png" alt="Settings - Automation" /></a>
      <p align="center"><sub><b>Settings - Automation</b> - pause, lock and vent positions, motor protection</sub></p>
    </td>
    <td width="33%"></td>
    <td width="33%"></td>
  </tr>
</table>

<table>
  <tr>
    <td width="33%" valign="top">
      <a href=".github/screenshots/mobile-covers.png"><img src=".github/screenshots/mobile-covers.png" alt="Mobile - Covers" /></a>
      <p align="center"><sub><b>Mobile - Covers</b> - one card per row</sub></p>
    </td>
    <td width="33%" valign="top">
      <a href=".github/screenshots/mobile-rules.png"><img src=".github/screenshots/mobile-rules.png" alt="Mobile - Rules" /></a>
      <p align="center"><sub><b>Mobile - Rules</b> - next event of every rule</sub></p>
    </td>
    <td width="33%" valign="top">
      <a href=".github/screenshots/mobile-settings.png"><img src=".github/screenshots/mobile-settings.png" alt="Mobile - Settings" /></a>
      <p align="center"><sub><b>Mobile - Settings</b> - sections as a horizontal strip</sub></p>
    </td>
  </tr>
</table>

<sub>The screenshots show the panel with demo data.</sub>

## Features

### Panel

- **Cover mosaic** - animated cards with position slider, status, room temperature, current and next rule
- **Forecast** - the next rule of every cover with day and time, or the conditions it is waiting for, including holidays from the Workday integration
- **Next event per rule** - in the rules tab
- **Run a rule now** - move its covers by hand, with or without checking its conditions, also from shortcut buttons in the covers tab
- **Header** - sun position, outdoor temperature, weather, solar radiation, workday or holiday, active scenario
- **Sort and arrange** - by name, facade, status or temperature, or by drag and drop; remembered on every device
- **Safe editing** - changes are written only after **Save** and a confirmation
- **Backup** - export and import the whole configuration
- **Accent colour and background** - follow the Home Assistant theme, or pick an accent and one of four grey backgrounds under **Settings** > **General**
- **Desktop and mobile**, in English, German, French, Italian and Spanish, with a language choice in Settings > General (default: the language of Home Assistant)

### Automation

- **Rules with priorities** - combine conditions with AND or OR, duplicate rules
- **Positions per cover** - one rule can open each cover differently
- **Time schedules** - fixed times or relative to sunrise and sunset with an optional duration, weekdays and workdays
- **Sun-based shading** - react when the sun hits a facade, with entry and exit times per facade; the facade form shows a small compass and the times for today while you type
- **Temperature and weather** - indoor and outdoor thresholds, comfort range, weather and solar radiation
- **Any entity as condition** - state and numeric state conditions
- **Scenarios** - switch between modes such as "Summer", "Winter" or "Vacation"
- **Manual override** - automation pauses after a manual command, for a time or until the next rule takes over
- **Window and ventilation sensors** - lock or vent positions while a window is open or tilted
- **Wind protection**
- **Motor protection** - minimum position change, minimum time between changes, hysteresis
- **Tilt and inverted covers**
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

All configuration is done in the sidebar panel. A good order for a new installation:

1. **Settings** - slider resolution, orientation of the living area and the four sides of the house, building **Facades** (following a side of the house, or with their own direction and width), sensors, comfort temperatures, pause duration, wind protection
2. **Covers** - add the cover entities to manage and assign their facades
3. **Rules** - combine conditions (sun, temperature, time, weather, state and more) with a target position
4. **Scenarios** - define modes that disable specific rules

When several rules match a cover, the one with the highest priority wins. Drag the rules to change the order.

### Header

Next to the **Automation** switch the panel shows the sun position (azimuth / elevation), outdoor temperature, weather and solar value when configured, and the active scenario. With a **Workday sensor** set under **Settings** > **Sensors** it also shows whether today is a **Workday**, **Weekend** or **Holiday** (a day off from Monday to Friday), and the next such holiday within two weeks. The next holiday needs a sensor of the Home Assistant **Workday** integration; holiday names are not shown.

### Saving changes

Changes to rules, scenarios (name, icon and rule switches), facades and settings are written only after **Save** and a confirmation. Closing the editor, changing section or tab without saving discards them, without asking.

**Add rule** only opens the editor: the rule is created, and can move covers, after **Save** and the confirmation, which warns if it has no conditions (it applies at all times), no facade and cover (it applies to all of them) or neither (automation never applies it).

Operating switches act at once: **Automation** in the header, the switch of a rule, **Activate** of a scenario, the switch on a cover card. So do the order of rules and covers, adding a cover, facade or scenario, and duplicating a rule (the copy starts disabled); deleting asks for confirmation.

### Backup

**Settings** > **Backup** exports the whole configuration: covers with their settings, facades, rules (including positions per cover and condition durations), scenarios, the active scenario, all settings and the sort order of the cover cards. Running pauses and locks, the activity log and the update interval from the integration options are not part of it.

### Cover cards

The **Covers** tab shows one card per cover (four per row on a wide screen):

- A window with the shutter at its current position, a day or night sky, the sun while it is on the facade of the cover, the moon at night
- With a **Weather entity** set under **Settings** > **Sensors**: a symbol for clouds, rain, snow (also for hail), fog or thunderstorm takes the place of the sun or moon; partly cloudy weather behaves like sunny weather, but the symbol is the sun peeking out behind a cloud: it appears only on the covers the sun is on, where the glass yellows, and at night it shows the moon behind a cloud
- A switch that turns the automation of this cover off and on, applied at once. Off means no rule moves it; lock, vent and wind protection stay active
- A slider to move the cover. This counts as manual operation and pauses its automation. Its step is set under **Settings** > **General** > **Sliders resolution** (1 to 25); 0% and 100% can always be selected. With **Settings** > **General** > **Move sliders by their knob only** the slider reacts to dragging its knob and ignores taps elsewhere
- Status, with the remaining pause time or **to next event**
- Room temperature
- The rule in control and the next one, with the expected time. A rule of higher priority that is waiting for sun, temperature or another entity is listed with those conditions

The forecast looks up to two weeks ahead. It calculates times, sunrise, sunset, weekdays and workdays, and assumes that all other conditions stay as they are now. A day beyond tomorrow is shown with weekday and date.

Holidays are taken from the Home Assistant **Workday** integration: for every sensor of that integration used in a rule (workday or state condition), Shutter Matic asks it about the coming days with the `workday.check_date` action. For a workday condition based on any other entity (a template sensor, a group, a helper) the future is unknown; the card then says that holidays are not considered.

The cards can be sorted by name, facade, status or temperature in the **Sort by** menu, where the arrow next to it reverses the order, or by hand: choose **Manual**, then drag a card by its dots (mouse or finger). Sort choice and manual order are stored in Home Assistant, so they are the same on every device.

### Cover settings

Click the name or the window of a card to open the settings of a cover. Nothing is written until you press **Save** and confirm the dialog that lists the changes. **Remove cover** works the same way: it only marks the cover, then **Save** and a confirmation remove it. Closing the window or changing tab discards whatever was not saved, without asking.

### Accent colour

**Settings** > **General** > **Accent colour** replaces the primary colour of the theme inside this panel, after **Save**: sliders, switches, buttons, tabs, links and position bars. **Theme colour** goes back to the theme. Status colours (green, orange, red, blue for venting and cooling), the cover scenes and white text keep their colour.

### Background

**Settings** > **General** > **Background** offers four greys, from almost black to medium grey, for the page, cards and dialogs of this panel, with light text even over a light theme. **Theme** keeps the colours of Home Assistant.

### Sidebar button

When Home Assistant hides its sidebar (narrow screen, or **Always hide the sidebar** in your profile), the button with three lines at the top left of the panel opens it.

## Rules

Every enabled rule shows its next event: when its conditions next start to match, whether it is active now, and which sensor based conditions it is waiting for. Priorities are not considered there.

A rule without facades and covers applies to all covers; a rule without conditions applies at all times. A rule with neither is never applied by the automation.

### Run a rule now

The play button below the switch of a rule moves its covers once, after a confirmation. The dialog opens with **Manual action without rule check** (orange buttons) or **Manual action with rule check** (green buttons), then a table with the covers that move and their positions and, in grey, the covers left out with the reason:

- Conditions, priorities, scenarios, the switch of the rule and the **Automation** switch are not checked. The saved rule is used, not unsaved changes. A rule without facades and covers moves all covers.
- Not moved, and listed afterwards: covers with an open window (lock sensor), covers with automation off or unavailable, and all covers during wind protection. A tilted window (vent sensor) keeps the cover at its vent position or higher.
- A cover for which another rule, or no rule, is in control is then paused like after any manual operation, so the automation does not move it back at once (see below).

The menu **Shortcut in Covers** next to the switch of a rule puts a play button with its name next to the **Sort by** menu of the covers tab:

- **None** - no button.
- **Without conditions** (orange) - works like the play button of the rule.
- **With conditions** (green) - first checks the conditions of the rule for each cover, as the automation would right now, and moves only the covers where they hold. Priorities, scenarios and the switch of the rule do not count. The others are listed as "conditions not met". With a rule that has the condition **Sun on facade** and no facade or cover assigned, it moves just the covers the sun is on.

The choice applies at once, and the confirmation says "with rule check" or "without rule check". A button from the earlier switch becomes **Without conditions**.

### Duration of sunrise and sunset conditions

**Time after sunrise** and **Time after sunset** have an optional **Duration** in minutes. With offset 0 and duration 5 after sunset, the condition matches only from sunset until five minutes later. Without a duration it matches until midnight. The editor shows the next time window.

When a rule ends this way and another rule with a lower priority matches at that moment, that rule takes over and moves the cover.

### Positions per cover

In the rule editor, **Positions per cover** lists the covers the rule applies to. A value entered there replaces the target position (or tilt position) of the rule for that cover only; an empty field uses the value of the rule. Tilt fields appear for covers with tilt support. Changes are stored with **Save**. When a cover is no longer part of the rule, its own values are dropped on the next save.

## Manual override and pause

When a cover is moved by something other than Shutter Matic (wall switch, remote, another automation, the Home Assistant UI), its automation is paused. The pause duration is set globally in **Settings** and can be overridden per cover.

| Pause duration | Behaviour |
|----------------|-----------|
| 1 - 480 minutes | Automation resumes when the time is over |
| 0 | **Pause to next event**: automation resumes when a rule takes over the cover |
| Empty (per cover) | The global value is used |

The default is 10 minutes.

With **pause to next event**:

- The rule winning at the moment of the pause is remembered. The pause ends when another rule takes over: a different rule wins, or a rule starts after a time without one. That includes the same rule starting again, and a rule of lower priority coming back when a higher one ends.
- A rule that ends with no other taking over does not end the pause: the cover would not move anyway.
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

1. **Status priority** — WIND_PROTECTED, LOCKED (window open), VENTING (window tilted) and PAUSED all override rule evaluation. The cover cards show the current status and the winning rule.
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
