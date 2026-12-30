# Solar Dashboard for Home Assistant

A real-time solar monitoring dashboard for Home Assistant, built as a HACS-compatible custom panel. It combines a live 3D architectural model of your home with a calm telemetry HUD: battery state (JK BMS, JBD, Daly, BatMON and more), solar generation forecasts (NOAA-based), a sky and weather scene driven by local observations, historical charts and hardware controls — all in one full-page panel.

![Solar Dashboard (light theme)](images/screenshot-light.png)

*Light theme — 3D command center with KPI strip, inspector and analytics dock*

![Solar Dashboard (dark theme)](images/screenshot-dark.png)

*Dark theme — quiet warm-neutral surfaces with one accent*

## Features

- **3D architectural command center** — a stylized miniature of your home with a cutaway Energy Room, 16S battery rack, inverter, utility pylon and dynamic rooftop solar array driven by your HA panel helpers
- **Auto-discovering BMS monitoring** — works with JK, JBD, Daly, BatMON and other integrations (no hardcoded entity IDs)
- **Battery inspector** — radial SOC gauge with threshold ticks and leading cap dot, live power/voltage/current/energy readings, pack details, cell balancing and controls
- **Cells & controls** — C1–C16 cell voltages with outlier highlighting and two-way hover sync with the 3D rack; charging, discharging, grid input, top balancing and SOC steppers with optimistic feedback
- **Unified sky & astronomy** — NOAA/Meeus solar position plus Astronomy Engine ephemerides drive the sun, moon phase, stars, planets, shadows and live ISS marker; time comes from Home Assistant, not the theme
- **Weather-reactive 3D scene** — wind-driven rain, snow, sleet and hail with roof/plinth collision, seven cloud profiles, fog, lightning flashes and condition-gated rainbows; unknown or stale weather stays explicitly unknown
- **Analytics dock** — canvas charts with crosshair/tooltip for Live, Yesterday, 7 Days and 30 Days ranges (Power, Battery SOC, Solar actual vs estimated)
- **Rolling telemetry numbers** — live readouts render with `number-flow` digit animation, locale-aware formatting, accessible values and reduced-motion support
- **Auto-discovering grid sensors** — SolarEdge, Enphase, GoodWe, Sungrow, SMA, Victron and more; import-only flow rules (no grid charging, no export)
- **20 locales, dark/light themes, container-responsive layout** — docked inspector on desktop, overlay on tablet, drag-dismiss bottom sheet on mobile; 12px minimum type and keyboard shortcuts (1–6, C, A, Esc)
- **24/7 kiosk mindset** — adaptive frame pacing, WebGL context loss/restore handling, visibility/freeze pausing and clean remount disposal
- **Native HA integration** via the `hass` object — no tokens or manual WebSocket setup required

## Prerequisites

- **Home Assistant 2025.1.0+**
- **BMS integration** — JK BMS (ESPHome), JBD, Daly, BatMON, or any integration providing BMS sensor data
- **Solar inverter / grid integration** (optional) — Any integration that exposes a grid power sensor (see [Grid Entity Discovery](#grid-entity-discovery) below). Auto-discovered at startup — no configuration needed.
- **Weather integration** — Any HA weather integration (Google Weather, PirateWeather, Met.no, etc.) for cloud cover, conditions, and wind speed. The dashboard auto-selects the freshest available source.
- **Moon integration** (optional) — Built-in HA integration for moon phase brightness. Enable via Settings → Devices & Services → Add Integration → "Moon". The dashboard auto-discovers the moon phase entity — no configuration needed.
- **HACS** (optional) — for automated installation and updates

## Installation

### Via HACS (Recommended)

1. Open HACS in Home Assistant
2. Click the three-dot menu (top right) -> **Custom repositories**
3. Add the repository URL, select category **Lovelace**
4. Click **Download** on the Solar Dashboard card
5. Add the panel configuration (see below)
6. Restart Home Assistant

### Manual Installation

1. Download `solar-dashboard.js` from the [latest release](../../releases/latest)
2. Copy it to `/config/www/solar-dashboard/solar-dashboard.js` on your HA instance
3. Add the panel configuration (see below)
4. Restart Home Assistant

## Configuration

Add this to your `configuration.yaml`.

**If you installed via HACS (Recommended):**
```yaml
panel_custom:
  - name: solar-dashboard
    url_path: solar
    sidebar_title: Solar
    sidebar_icon: mdi:solar-power
    module_url: /local/community/solar-dashboard/solar-dashboard.js
```

**If you installed manually:**
```yaml
panel_custom:
  - name: solar-dashboard
    url_path: solar
    sidebar_title: Solar
    sidebar_icon: mdi:solar-power
    module_url: /local/solar-dashboard/solar-dashboard.js
```

Restart Home Assistant after adding the configuration.

## Solar Panel Configuration

The dashboard auto-creates the following HA helpers on first load (requires admin user). Adjust them via **Settings -> Helpers**:

| Helper | Default | Range | Unit | Description |
|--------|---------|-------|------|-------------|
| `input_number.solar_panel_count` | 6 | 1–100 | panels | Number of solar panels |
| `input_number.solar_panel_rated_watts` | 585 | 50–1000 | W | Rated wattage per panel |
| `input_number.solar_panel_efficiency` | 22.6 | 5–30 | % | Panel efficiency |
| `input_number.solar_panel_tilt` | 7.5 | 0–90 | ° | Panel tilt angle |
| `input_number.solar_panel_azimuth` | 220 | 0–360 | ° | Panel azimuth (south=180) |
| `input_number.solar_panel_width` | 2.278 | 0.5–3 | m | Panel width (for area calculation) |
| `input_number.solar_panel_height` | 1.134 | 0.5–2 | m | Panel height (for area calculation) |
| `input_text.solar_panel_model` | NOVA585TG144 | — | — | Panel model name (display only) |
| `input_text.solar_panel_type` | TOPCon | — | — | Panel technology type (display only) |

If you are not an admin user, helpers cannot be auto-created. The dashboard will use hardcoded defaults and log a warning. An admin can create the helpers manually via Settings -> Helpers.

## BMS Entity Discovery

The dashboard automatically discovers BMS entities through keyword matching — no manual configuration required. It scans all `hass.states` entities and matches them against known BMS naming patterns across multiple integrations:

### Supported BMS Integrations

| Integration | Example Entity ID Pattern |
|-------------|--------------------------|
| JK BMS (ESPHome) | `sensor.jk_bms_jk_bms_capacity_remaining` |
| JBD / Xiaoxiang | `sensor.jbd_bms_state_of_charge` |
| Daly BMS | `sensor.daly_bms_total_voltage` |
| BatMON Add-on | `sensor.battery1_capacity_remaining` |

### Discovery Tiers

1. **Keyword Auto-Discovery** (primary) — Scans all entities, matches by keyword in entity_id and friendly_name. Works with any BMS integration using standard naming conventions.

2. **BMS Prefix Helper** (fallback, lazy) — If keyword discovery finds fewer than 5 entities, the dashboard auto-creates `input_text.bms_entity_prefix` (default: `jk_bms_jk_bms`) to construct entity IDs. You can change this helper to match your BMS naming convention.

### Dynamic Re-Discovery

The dashboard re-discovers entities when `input_text.bms_entity_prefix` changes, allowing you to switch BMS configurations without restarting.

### Discovered Entity Roles

| Role | Entity Type | Keyword Match |
|------|-------------|---------------|
| SOC | sensor | `capacity_remaining` |
| Voltage | sensor | `total_voltage` |
| Current | sensor | `current` |
| Power | sensor | `power` |
| Temperature 1/2 | sensor | `temperature_sensor_1`, `temperature_2` |
| MOSFET Temperature | sensor | `power_tube_temperature` |
| Cell Voltages (1–N) | sensor | `cell_voltage_1` through `cell_voltage_N` |
| Min/Max Cell Voltage | sensor | `min_cell_voltage`, `max_cell_voltage` |
| Cycles | sensor | `charging_cycles` |
| Balancing | binary_sensor | `balancing` |

Additional roles (firmware, throughput, manufacturer, cell count, etc.) are also discovered automatically.

### Battery Chemistry Detection

The dashboard automatically detects battery chemistry using two methods:

1. **Primary**: `battery_type` entity from the BMS (available on JK BMS)
2. **Fallback**: Voltage-per-cell calculation (`total_voltage / strings`)

| Detected Chemistry | Volts/Cell | Example (16S) |
|-------------------|------------|---------------|
| LiFePO₄ | 3.2V | 51.2V |
| NMC / Li-ion | 3.7V | 59.2V |
| LTO | 2.3V | 36.8V |

The detected chemistry is displayed in the battery card and used to calculate the correct nominal voltage.

## Grid Entity Discovery

The dashboard automatically discovers grid power sensors from any major inverter integration — no manual configuration required. It scans `hass.states` by keyword at startup and handles both split sensors (separate import/export) and signed sensors (a single positive/negative value).

### Supported Inverter Integrations

| Integration |
|-------------|
| SolarEdge |
| Enphase Envoy |
| SMA |
| Fronius |
| Huawei SUN2000 (`huawei_solar`) |
| GoodWe |
| Sungrow |
| Deye / Solarman |
| Growatt |
| Victron |
| Sofar Solar |
| Shelly EM |
| ESPHome grid monitors |

The grid line in the powerflow card shows amber import flow when grid power is being consumed, and goes idle when no grid entity is found.

## Required Entities

The dashboard reads from these entity groups:

- **BMS entities** — Auto-discovered via keyword matching (see table above). No hardcoded entity IDs required.
- **Grid power sensor** (optional) — Auto-discovered from any supported inverter integration (see [Grid Entity Discovery](#grid-entity-discovery)). Powers the grid node in the powerflow card.
- **`weather.*`** — Cloud cover, weather condition, and wind speed (for solar forecast adjustment, weather effects, and wind-reactive particles). The dashboard automatically selects the most recently updated `weather.*` entity, skipping unavailable ones — no manual configuration needed.
- **Moon phase sensor** (optional) — Moon phase for disc brightness. Provided by the built-in Moon integration. Auto-discovered by state value — no hardcoded entity ID.
- **`input_number.solar_*`** — Panel configuration helpers (auto-created)
- **`zone.home`** — Location for solar position calculations (uses `hass.config` lat/lon as primary)

## Troubleshooting

**Dashboard doesn't appear in sidebar:**
- Verify the `panel_custom` entry in `configuration.yaml` is correctly formatted
- Ensure you restarted HA after adding the config
- Check the file path matches where you placed the JS file

**"Not admin" warning / helpers not created:**
- Log in as an admin user for the first load to trigger helper auto-creation
- Alternatively, create the helpers manually via Settings -> Helpers

**No battery data showing:**
- Verify a BMS integration is installed (JK BMS, JBD, Daly, BatMON, etc.)
- Check that BMS entities are available in Developer Tools -> States
- If using a non-standard BMS integration, set `input_text.bms_entity_prefix` to match your entity naming pattern

**Weather effects not showing:**
- Ensure at least one weather integration is configured and has a non-unavailable `weather.*` entity
- Check Developer Tools -> States for any `weather.*` entity — the dashboard picks the freshest one automatically
- If all weather entities show `unavailable`, check the integration's API key or connectivity

**Console errors:**
- Open browser Developer Tools (F12) -> Console tab
- Check for JavaScript errors and report them as issues

## Development

```bash
# Install dependencies
npm install

# Run the unit tests
npm test

# Build the single-file bundle (output: dist/solar-dashboard.js)
npm run build

# Local source harness with synthetic Home Assistant fixtures (no live calls)
node dev/serve.mjs
# → http://127.0.0.1:49629/
```

The project uses Rollup to bundle the ES modules in `src/` into a single distributable file. The development harness (`dev/`) uses import maps so the same source modules can be verified without a build; `dev/capture.html` and `dev/frame.html` render the component at fixed viewport sizes for screenshot and container-layout checks.

### Source Structure

```
src/
  solar-dashboard.js    # Main Web Component, lifecycle, telemetry pipeline
  ha-bridge.js          # HA state access, entity discovery, history/statistics
  solar-engine.js       # NOAA/Meeus solar + lunar ephemerides and degradation
  weather-state.js      # Weather provider priority, blending, and observation state
  iss-tracker.js        # International Space Station real-time orbit tracker
  energy-state.js       # Power balance routing and domain invariant validation
  controls.js           # Optimistic hardware controls and step bounds
  charts.js             # Canvas charting with animated datasets & crosshair tooltips
  flow.js               # number-flow binding and null/fallback handling
  flow-format.js        # Pure numeric formatting specs for live readouts
  icons.js              # One inline line-icon set and weather icon mapping
  motion.js             # Shared easing curve and durations (CSS + JS)
  hud-state.js          # Pure inspector selection rules
  chart-utils.js        # Adaptive chart label spacing
  i18n.js               # Multi-language translations across 20 locales
  i18n-weather.js       # Weather, provenance and HUD labels merged into i18n
  hud/
    hud-template.js     # HUD shell, weather popover, inspector, analytics dock, events
    hud-styles.js       # Design tokens, container-query layout, inspector & chart styles
  scene/
    world-scene.js      # Three.js orchestration, camera presets & fly-to easing
    sky-state.js        # Ephemeris-driven celestial positions and sky parameters
    sky-environment.js  # 3D celestial sphere, 4-way theme matrix, moon terminator & mist
    weather-effects.js  # Atmospheric lighting, cloud archetypes, rain/hail/sleet
    weather-particles.js# GPU particle system with roof/plinth collision & bounce
    house-compound.js   # 3D architectural compound, 16S cells, balancing arc, inverter LEDs
    energy-conduits.js  # Dynamic power conduits with charge/discharge polarity
    star-catalogue.js   # 925 bright stars with astronomical coordinates & magnitudes
```

## Licenses & Attribution

- **Application Code**: Licensed under the [MIT License](LICENSE). Copyright (c) 2026 Kiran J.
- **Third-Party Libraries**: [Three.js](https://threejs.org/) (MIT), [Astronomy Engine](https://github.com/cosinekitty/astronomy) (MIT), [NumberFlow](https://github.com/barvian/number-flow) (MIT) and [bezier-easing](https://github.com/gre/bezier-easing) (MIT).
- **Bundled Star Catalogue**: Derived from the [HYG Database v4.1](https://github.com/astronexus/HYG-Database) (David Nash / Astronexus), licensed under [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/). See [`NOTICE`](NOTICE) for full attribution and modification details.
