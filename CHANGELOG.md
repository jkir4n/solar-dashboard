# Changelog

All notable changes to this project will be documented in this file.

## v0.67.2 (2026-12-30)

### Bug Fixes
- Prefer Google Weather by attribution and provider metadata


## v0.67.1 (2026-12-30)

### Bug Fixes
- Restore night readability of the 3D scene


## v0.67.0 (2026-12-30)

### Features
- Refine command center HUD, responsive inspector and motion


## v0.66.1 (2026-11-04)

### Bug Fixes
- Guard solar chart range fetch when PV power entity is absent


## v0.66.0 (2026-11-03)

### Features
- 3D Command Center architectural redesign and HUD command stage


## v0.65.1 (2026-09-01)

### Bug Fixes
- Power flow layout grid alignment and cell delta trend HTML rendering


## v0.65.0 (2026-09-01)

### Features
- Enhance UI/UX telemetry polish and atmospheric weather effects


## v0.64.3 (2026-08-31)

### Bug Fixes
- Cell balancer null handling, inverter kw power scaling, and ttf calculations


## v0.64.2 (2026-08-31)

### Bug Fixes
- Resolve forecast cache miss, charts resize listener leak, and duplicate render method


## v0.64.1 (2026-08-31)

### Bug Fixes
- Polish analytics charts timezone formatting and value headers
- Update README with battery hero, powerflow, and typography features


## v0.64.0 (2026-08-19)

### Features
- Add leading glow cap dot to battery SOC ring and frosted status pill


## v0.63.1 (2026-08-19)

### Bug Fixes
- Polish power flow layout with circular emblems and clean typography
- Redesign power flow with circular emblems and clean typography


## v0.63.0 (2026-08-19)

### Features
- Upgrade power flow card with frosted node cards and distribution hub


## v0.62.0 (2026-08-19)

### Features
- Enhance typography with tabular-nums and eliminate animation layout thrashing


## v0.61.6 (2026-08-06)

### Bug Fixes
- Weather background hidden behind HA opaque panel background


## v0.61.5 (2026-08-06)

### Bug Fixes
- Weather fade pin, render-loop leak, tab-restore, moon halo NaN


## v0.61.4 (2026-08-02)

### Bug Fixes
- Sun/moon disc contrast in light theme
- Theme-aware UI colors (battery arc, chart crosshair, junction dot, watt labels)
- Theme-aware fog and hail rendering for light theme
- Theme-aware night-sky objects (stars, shooting stars, Milky Way, ISS)
- Theme-aware cloud gradient, edge, and rim for light theme
- Propagate theme changes to weather FX engine at runtime


## v0.61.3 (2026-08-02)

### Bug Fixes
- Add MIT license and dashboard screenshots for HACS validation


## v0.61.2 (2026-08-02)

### Bug Fixes
- Comply with HACS manifest schema — remove version key, add validate action


## v0.61.1 (2026-06-03)

### Bug Fixes
- Correct halo physics, rain NaN guard, cloud shadow origin, ISS snap


## v0.61.0 (2026-05-31)

### Features
- Live attribute modifiers for sky gradient — UV index, golden hour
- Guard zero-radius ellipse, clamp shadow rect, hoist THICK_ARCHETYPES constant, use smoothed cloud coverage
- Volumetric cloud approximation — anvil top, silver lining, underside shadow
- Remove double opacity in _renderHailstones fillStyle strings
- Add dedicated hail particle system (hailstone kind)
- Trim README — remove implementation internals from features, condense discovery tables


## v0.60.8 (2026-05-28)

### Bug Fixes
- Soft-mask moon glow at terminator and fade disc edge to transparent


## v0.60.7 (2026-05-27)

### Bug Fixes
- Clip moon glow to lit side to eliminate full-circle outline on dark crescent


## v0.60.6 (2026-05-27)

### Bug Fixes
- Use opaque fill for moon phase destination-out erasure


## v0.60.5 (2026-05-27)

### Bug Fixes
- Render moon disc on offscreen canvas to fix gibbous phase brightness asymmetry


## v0.60.4 (2026-05-26)

### Bug Fixes
- Remove _firstFrame reset from start() to prevent lerp snap on every HA state update


## v0.60.3 (2026-05-26)

### Bug Fixes
- Snap weather lerp values to targets on first frame to prevent cold-start dull appearance


## v0.60.2 (2026-05-26)

### Bug Fixes
- Moon gibbous phase renders as oval blob — ellipse restoration now clipped to dark side only

## v0.60.1 (2026-05-26)

### Bug Fixes
- T3.5 aurora main-particle render path missing curtain rays, third harmonic, and nitrogen emission

## v0.60.0 (2026-05-26)

### Features
- Align perspective alpha-scale guard to blue-shift threshold
- Atmospheric perspective on far clouds via visibility-driven Rayleigh shift
- Aurora ray gradient reuse and nitrogen band anchoring
- Aurora curtain rays, multi-frequency waves, nitrogen emission
- Rainbow post-rain afterglow and secondary bow
- Moon phase constructor init and start() scope
- Moon phase-accurate disc via Meeus Ch.48, continuous cloud gating, celestial wash migration to _effective.moon_illumination
- Fog double-opacity, density clamp, null-visibility fallback
- Fog visibility-gate, noise-driven placement, density gradient
- Tier 3 weather rendering implementation plan
- Tier 3 weather rendering design spec


## v0.59.3 (2026-05-24)

### Bug Fixes
- Add cloud spawning to snowy/hail conditions


## v0.59.2 (2026-05-24)

### Bug Fixes
- Render clouds for precipitation conditions by decoupling cloud render block from else-if chain


## v0.59.1 (2026-05-24)

### Bug Fixes
- Pass canvas param to recursive _createParticles cloudy calls


## v0.59.0 (2026-05-24)

### Features
- Render nimbostratus/cumulonimbus clouds during precipitation conditions


## v0.58.6 (2026-05-24)

### Bug Fixes
- Pack info 4-col to 2-col on mobile (info-row)


## v0.58.5 (2026-05-24)

### Bug Fixes
- Pack info grid 4→2 columns on mobile


## v0.58.4 (2026-05-24)

### Bug Fixes
- Mobile layout - stack Solar Panels and Controls vertically; fix condition text overflow


## v0.58.3 (2026-05-23)

### Bug Fixes
- Remove precipIntensity hard guard; move cirrus lighter composite to offscreen source-over
- Weather-fx.js
- Weather-fx.js


## v0.58.2 (2026-05-23)

### Bug Fixes
- Rain/sleet particles always spawn when condition is rainy; wire windGustSpeed, dewPoint, pressure to WeatherFX
- Weather-fx.js
- Weather-fx.js
- Solar-dashboard.js
- Solar-dashboard.js
- Weather-fx.js
- Weather-fx.js


## v0.58.1 (2026-05-23)

### Bug Fixes
- Cloud rendering — destination-in masking replaces broken clip approach
- Weather-fx.js


## v0.58.0 (2026-05-23)

### Features
- Cloud clip-then-shade rendering — unique lobe silhouettes per cloud
- Weather-fx.js
- Weather-fx.js


## v0.57.0 (2026-05-22)

### Features
- T2.3 cloud morphing, cirrus archetype, precip colouring, atmospheric perspective
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- T2.2 invert yBase shift direction — high T-Td spread → clouds higher on canvas
- Weather-fx.js
- T2.2 simplex noise cloud lobe generation + dew-point cloud base height
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Noise.js
- T2.5 activeDendrites counter race + decrement leak on condition change
- Weather-fx.js
- T2.5 snowflake shape variety, temperature character, dew-point sparkle, dual-freq sway
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- T2.1 multi-layer rain with parallax depth and stagger transitions
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- T2.4 pressure null fallback rgb(180,200,255); boltInterval single-value lerp
- Weather-fx.js
- Weather-fx.js
- T2.4 lightning multi-stroke sequences, sheet lightning, pressure colour, UV gating
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- T2.6 apply windFeel tint to fog overlay; cloud/fog/snow gust phases confirmed
- Weather-fx.js
- T2.6 wind gust propagation to all particle types with windFeel per-particle tint
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- P0 wire windGustSpeed, dewPoint, pressure fields + fix field name discrepancies
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js


## v0.56.5 (2026-05-20)

### Bug Fixes
- Guard WeatherFX render loop against null canvas context; throttle forecast fetch retries on failure
- Solar-dashboard.js
- Solar-dashboard.js
- Weather-fx.js


## v0.56.4 (2026-05-19)

### Bug Fixes
- Add precipProbability to updateDynamic and fxKey to unblock scatter gate
- Solar-dashboard.js
- Solar-dashboard.js
- Weather-fx.js


## v0.56.3 (2026-05-19)

### Bug Fixes
- Use lerped _cloudCovCur in _renderStarField and _renderGoldenHourOverlay
- Weather-fx.js
- Weather-fx.js


## v0.56.2 (2026-05-19)

### Bug Fixes
- Wire precipitation_probability and remaining state._effective refs to WeatherFX scalars
- Solar-dashboard.js
- Solar-dashboard.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js


## v0.56.1 (2026-05-19)

### Bug Fixes
- Wire uvIndex/humidity/temperature through WeatherFX.start() to sunray renderer
- Solar-dashboard.js
- Solar-dashboard.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js


## v0.56.0 (2026-05-19)

### Features
- Humidity and temperature modifiers for sunray alpha (T1.4)
- Weather-fx.js
- Weather-fx.js


## v0.55.4 (2026-05-18)

### Bug Fixes
- Discover grid switch outside BMS device
- README.md


## v0.55.3 (2026-05-18)

### Bug Fixes
- Weather forecast callWS with return_response at top level
- Solar-dashboard.js


## v0.55.2 (2026-05-18)

### Bug Fixes
- Use callService for weather forecast (callWS weather/forecast removed in HA 2024.x)
- Solar-dashboard.js


## v0.55.1 (2026-05-18)

### Bug Fixes
- Lerp undefined in weather-fx and sunElevation scope in solar-dashboard
- Solar-dashboard.js
- Weather-fx.js


## v0.55.0 (2026-05-18)

### Features
- Tier 1 weather rendering enhancements (T1.1-T1.6)
- Regenerate dist for Tier 1 weather rendering enhancements
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js


## v0.54.10 (2026-05-16)

### Bug Fixes
- Regenerate dist for v0.54.9
- Make mesh warm modifiers context-aware (day/night + weather)


## v0.54.9 (2026-05-16)

### Bug Fixes
- Suppress warm mesh modifiers for overcast/rainy conditions


## v0.54.8 (2026-05-15)

### Bug Fixes
- Restore missing midY definition in aurora render


## v0.54.7 (2026-05-15)

### Bug Fixes
- Use this._weatherCondition in _renderOverlay (was state)


## v0.54.6 (2026-05-15)

### Bug Fixes
- Cool-tone weather FX for rainy/overcast nights


## v0.54.5 (2026-05-15)

### Bug Fixes
- Use WebSocket weather/forecast type for forecast data


## v0.54.4 (2026-05-15)

### Bug Fixes
- Use REST API callApi for weather forecast instead of callWS


## v0.54.3 (2026-05-15)

### Bug Fixes
- Use callWS with call_service type for get_forecasts response


## v0.54.2 (2026-05-15)

### Bug Fixes
- Pass undefined for target in callService for get_forecasts


## v0.54.1 (2026-05-15)

### Bug Fixes
- Use callService for weather.get_forecasts instead of callWS


## v0.54.0 (2026-05-15)

### Features
- Forecast data pipeline with _effective blend, safety gates, and expanded fxKey


## v0.53.0 (2026-05-15)

### Features
- Aux sensor expansion + attribute-driven mesh backdrop modifiers


## v0.52.0 (2026-05-15)

### Features
- Visibility-driven fog overlay for non-fog conditions
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js


## v0.51.0 (2026-05-15)

### Features
- Discover aux weather sensors for precipitation and thunderstorm data
- Solar-dashboard.js
- Ha-bridge.js
- Ha-bridge.js
- Ha-bridge.js
- Ha-bridge.js
- Add AGENTS.md to .gitignore


## v0.50.14 (2026-05-12)

### Bug Fixes
- Use HA timezone for sun hours and fix 5 calculation bugs


## v0.50.13 (2026-05-12)

### Bug Fixes
- Fetch historical performance from HA by calculating actual vs estimated for each timestamp


## v0.50.12 (2026-05-12)

### Bug Fixes
- Fetch historical efficiency and sun hours from HA instead of live tracking


## v0.50.11 (2026-05-12)

### Bug Fixes
- Fetch today's peak power from HA history instead of tracking from page load


## v0.50.10 (2026-05-12)

### Bug Fixes
- Calculate performance and efficiency in real-time from live data


## v0.50.9 (2026-05-11)

### Bug Fixes
- Add solar savings translations for all 18 supported languages


## v0.50.8 (2026-05-11)

### Bug Fixes
- Use fetchHistoryRange, remove dead vars, fix null check


## v0.50.7 (2026-05-11)

### Bug Fixes
- Animate money saved and peak power values like battery card


## v0.50.6 (2026-05-11)

### Bug Fixes
- Calculate monthly savings from historical BMS throughput instead of accumulator


## v0.50.5 (2026-05-11)

### Bug Fixes
- Add smooth transition for day/night stat value changes


## v0.50.4 (2026-05-11)

### Bug Fixes
- Dim moon icons at night to match night block style
- Show moon icon for performance metrics at night instead of 0 values


## v0.50.3 (2026-05-11)

### Bug Fixes
- Reorganize stats into 2 rows - money+peak and performance+panel


## v0.50.2 (2026-05-11)

### Bug Fixes
- Show ambient temp as panel temp at night instead of --


## v0.50.1 (2026-05-11)

### Bug Fixes
- Add money saved, peak power and panel temperature to solar card


## v0.50.0 (2026-05-11)

### Features
- Add smooth fade transitions to solar night mode


## v0.49.3 (2026-05-11)

### Bug Fixes
- Remove duplicate percent signs in cloud/humidity display


## v0.49.2 (2026-05-11)

### Bug Fixes
- Align weather header typography and attribution layout
- Align weather header typography and attribution layout


## v0.49.1 (2026-05-10)

### Bug Fixes
- Weather hero card-in-card appearance and night empty state actual label
- Solar-dashboard.js
- Solar-dashboard.js
- Styles.js


## v0.49.0 (2026-05-10)

### Features
- Visual improvements batch 2 — weather hero, battery zone labels
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Styles.js
- Styles.js


## v0.48.0 (2026-05-10)

### Features
- Visual improvements batch 1 — night empty state, cell outlier borders, junction pulse
- Styles.js
- Solar-dashboard.js
- Styles.js
- Styles.js
- Solar-dashboard.js
- Styles.js
- Styles.js


## v0.47.1 (2026-05-10)

### Bug Fixes
- Remove time from top-balancing last-run sub-line
- Solar-dashboard.js


## v0.47.0 (2026-05-09)

### Features
- Expand BMS and inverter keyword coverage for Pylontech, Victron, EG4, Seplos and multi-string PV
- Ha-bridge.js
- Ha-bridge.js
- Ha-bridge.js
- Ha-bridge.js


## v0.46.1 (2026-05-09)

### Bug Fixes
- Top balancing last-run details not showing (use this._bridge._hass for state access)
- Solar-dashboard.js
- Solar-dashboard.js


## v0.46.0 (2026-05-09)

### Features
- Rename absorption to top balancing, add last run duration/date/time display
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Ha-bridge.js


## v0.45.1 (2026-05-09)

### Bug Fixes
- SOC threshold display, absorption status indicator, correct grid input description
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Ha-bridge.js
- Ha-bridge.js
- Ha-bridge.js
- Ha-bridge.js
- Ha-bridge.js


## v0.45.0 (2026-05-09)

### Features
- Add absorption mode, grid toggle, and grid SOC threshold controls
- Styles.js
- Ha-bridge.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Ha-bridge.js


## v0.44.1 (2026-05-09)

### Bug Fixes
- HomeW uses solarW when charging, dischgPower when discharging (no grid)
- Rebuild dist
- Solar-dashboard.js


## v0.44.0 (2026-05-09)

### Features
- Grid voltage/freq display and solar-battery-home power routing
- Rebuild dist
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Styles.js
- Solar-dashboard.js


## v0.43.0 (2026-05-08)

### Features
- Add grid status dot badge to grid node icon
- Styles.js
- Solar-dashboard.js
- Solar-dashboard.js


## v0.42.0 (2026-05-08)

### Features
- Visualize grid presence/absence using grid_status sensor
- Solar-dashboard.js
- Styles.js
- Ha-bridge.js
- Ha-bridge.js


## v0.41.3 (2026-05-08)

### Bug Fixes
- Move vertical flow watt text closer to line
- Styles.js


## v0.41.2 (2026-05-08)

### Bug Fixes
- Remove arc canvas from battery flow line to stop horizontal arc artefacts
- Solar-dashboard.js
- Solar-dashboard.js


## v0.41.1 (2026-05-08)

### Bug Fixes
- Extend grid flow line to junction using negative margin
- Styles.js


## v0.41.0 (2026-05-08)

### Features
- Restructure power flow hub as plus-sign cross layout with center junction
- Styles.js
- Solar-dashboard.js


## v0.40.8 (2026-05-08)

### Bug Fixes
- Center vertical flow line using absolute positioning
- Styles.js


## v0.40.7 (2026-05-08)

### Bug Fixes
- Center vertical flow lines in power flow hub


## v0.40.6 (2026-05-08)

### Bug Fixes
- Make all power flow rows full width for vertical line centering


## v0.40.5 (2026-05-08)

### Bug Fixes
- Reorder power flow nodes and lines for proper center alignment


## v0.40.4 (2026-05-08)

### Bug Fixes
- Use CSS grid for perfect power flow cross alignment


## v0.40.3 (2026-05-08)

### Bug Fixes
- Center vertical flow lines at cross hub


## v0.40.2 (2026-05-08)

### Bug Fixes
- Home flow line color reflects primary power source
- Fix power flow layout: move Home to right side of cross hub


## v0.40.1 (2026-05-08)

### Bug Fixes
- Power flow alignment - center Home node and stretch Grid line


## v0.40.0 (2026-05-08)

### Features
- Restructure power flow to 4-way cross layout (Battery bottom, Grid left)


## v0.39.5 (2026-05-08)

### Bug Fixes
- Vertical flow line meets hub center, proper cross layout
- Rebuild dist
- Styles.js


## v0.39.4 (2026-05-08)

### Bug Fixes
- Powerflow flex cross layout, solar aligned above home
- Rebuild dist
- Styles.js
- Solar-dashboard.js
- Styles.js
- Styles.js


## v0.39.3 (2026-05-08)

### Bug Fixes
- Powerflow cross layout centered, solar+controls mid-row, analytics+cells full-width
- Rebuild dist
- Solar-dashboard.js
- Styles.js
- Styles.js


## v0.39.2 (2026-05-07)

### Bug Fixes
- Battery+powerflow top row, solar+controls mid row
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Styles.js
- Styles.js
- Styles.js


## v0.39.1 (2026-05-07)

### Bug Fixes
- Flow-hub cross layout grid-area placement
- Styles.js
- README.md
- README.md
- README.md
- README.md


## v0.39.0 (2026-05-07)

### Features
- Powerflow cross layout with grid auto-discovery
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Styles.js
- Ha-bridge.js
- Ha-bridge.js
- Ha-bridge.js


## v0.38.8 (2026-05-05)

### Bug Fixes
- Weather animates from default to real condition on load


## v0.38.7 (2026-05-05)

### Bug Fixes
- Weather updates never get stuck — dynamic values always propagate


## v0.38.6 (2026-05-05)

### Bug Fixes
- Seamless weather transitions — cross-fade overlays + smooth cloud dimming


## v0.38.5 (2026-05-05)

### Bug Fixes
- Fetch real weather immediately on load


## v0.38.4 (2026-05-05)

### Bug Fixes
- Restart weather FX on tab visibility restore


## v0.38.3 (2026-05-05)

### Bug Fixes
- Start weather FX immediately, delay card reveal by 1s


## v0.38.2 (2026-05-05)

### Bug Fixes
- Background-first loading — weather + mesh gradient visible before cards


## v0.38.1 (2026-05-05)

### Bug Fixes
- Smooth skeleton loading — no DOM swap, CSS overlay fades to real data


## v0.38.0 (2026-05-05)

### Features
- Progressive skeleton loading with smooth card reveal


## v0.37.14 (2026-05-04)

### Bug Fixes
- Evict stale chart ImageData snapshots when canvas dimensions change


## v0.37.13 (2026-05-04)

### Bug Fixes
- Add freeze/resume Page Lifecycle API handlers


## v0.37.12 (2026-05-04)

### Bug Fixes
- _init() auto-retry with exponential backoff + manual retry button


## v0.37.11 (2026-05-04)

### Bug Fixes
- Weather particle rAF dirty-flag — stop rendering when nothing animates


## v0.37.10 (2026-05-04)

### Bug Fixes
- Periodic entity health check — auto-recover from renamed/deleted BMS sensors


## v0.37.9 (2026-05-04)

### Bug Fixes
- ISS API exponential backoff with circuit breaker


## v0.37.8 (2026-05-04)

### Bug Fixes
- Wrap update pipeline rAF callback in try/catch


## v0.37.7 (2026-05-04)

### Bug Fixes
- Add WebSocket disconnection detection with connection lost banner


## v0.37.6 (2026-05-04)

### Bug Fixes
- Add null guards for _updateUI, WeatherFX render, and chart canvas dimensions


## v0.37.5 (2026-05-04)

### Bug Fixes
- Add .catch() guards to toggle callService calls


## v0.37.4 (2026-05-04)

### Bug Fixes
- Clear Promise.race timeout IDs to prevent unhandled promise rejections


## v0.37.3 (2026-05-04)

### Bug Fixes
- Add .catch() to _loadChartRange calls in set hass() and tab handlers


## v0.37.2 (2026-05-04)

### Bug Fixes
- Add .catch() to all fire-and-forget async calls to prevent unhandled promise rejections


## v0.37.1 (2026-05-04)

### Bug Fixes
- Resolve WeatherFX state reference error and uncaught promise rejections


## v0.37.0 (2026-05-04)

### Features
- Add I2 error boundary for init failures and I4 device-based BMS entity discovery


## v0.36.0 (2026-05-04)

### Features
- Expand I12 localization to 20 languages with full template i18n and dynamic language change detection


## v0.35.2 (2026-05-04)

### Bug Fixes
- I12 regression - declare lang in _loadChartRange


## v0.35.1 (2026-05-04)

### Bug Fixes
- I12 regression - declare lang in _updateUI, _updateCellBalance, _applyBal, _refreshAllUI


## v0.35.0 (2026-05-04)

### Features
- Add 500px breakpoint with tighter spacing and font sizes for phone screens (I8)


## v0.34.0 (2026-05-04)

### Features
- Add localization support for dynamic UI labels via hass.language (I12)


## v0.33.0 (2026-05-04)

### Features
- Derive charging/discharging idle threshold from battery capacity (I15)


## v0.32.0 (2026-05-04)

### Features
- Filter nighttime zeros from 30D solar chart 7-day rolling average (I14)


## v0.31.23 (2026-05-04)

### Bug Fixes
- Skip cell balance re-render when voltage array unchanged (P15)


## v0.31.22 (2026-05-04)

### Bug Fixes
- Use lerped _moonBrightCur for star overlay dimming instead of raw _moonBrightness (NI18)


## v0.31.21 (2026-05-04)

### Bug Fixes
- Reset _newParticlesCreated flag in stop() for cleanliness (NI17)


## v0.31.20 (2026-05-04)

### Bug Fixes
- Cancel _updateRafId on disconnect to prevent callback on detached shadowRoot (NI12)


## v0.31.19 (2026-05-04)

### Bug Fixes
- Reset _cardsRevealed on disconnect to re-animate entrance sequence (NI11)


## v0.31.18 (2026-05-04)

### Bug Fixes
- Show distinct 'Fetch error' vs 'No data available' on chart canvases (NI10)


## v0.31.17 (2026-05-04)

### Bug Fixes
- Replace ctx.save/restore with manual globalAlpha save for cloud blit (P28)


## v0.31.16 (2026-05-04)

### Bug Fixes
- Change console.log to console.debug for helper creation messages (NI7)


## v0.31.15 (2026-05-04)

### Bug Fixes
- Remove redundant _updateWeather() call on visibility resume (NI16)


## v0.31.14 (2026-05-04)

### Bug Fixes
- Remove unused _cloudCanvasPool Map (NI13)


## v0.31.13 (2026-05-04)

### Bug Fixes
- Add 15s timeout to HA WebSocket history/stats fetch calls (NI14)


## v0.31.12 (2026-05-04)

### Bug Fixes
- Show error placeholder on chart canvases when fetch fails (NI9)


## v0.31.11 (2026-05-04)

### Bug Fixes
- Skip solar estimate at night, deduplicate POWER fetches, centralized animation loop
- P7: Single centralized animation loop — replaces 30+ independent rAF chains with one loop iterating all active animations per frame
- NI3: Deduplicate POWER entity fetches — when CHG_POWER and DISCHG_POWER both missing, fetch E.POWER once instead of twice
- NI1: Skip solar estimate at night — early return when sun elevation <= 0, avoiding ~144 wasted calcSolarOutput/getDegradationInfo calls per night
- Ignore .superpowers, .tmp, and MEMORY.md in .gitignore


## v0.31.9 (2026-05-04)

### Bug Fixes
- Remove double-applied wind on fog blobs (C10)


## v0.31.8 (2026-05-04)

### Bug Fixes
- Include cloud cover and ambient temp in forecast cache key (C8)


## v0.31.7 (2026-05-04)

### Bug Fixes
- Add canvas context loss/restore handling (C5)


## v0.31.6 (2026-05-04)

### Bug Fixes
- Wrap weather-fx rAF loop in try/catch for error recovery (C4)


## v0.31.5 (2026-05-04)

### Bug Fixes
- Cloud archetype threshold now triggers on coverage changes (C7)


## v0.31.4 (2026-05-04)

### Bug Fixes
- Guard NaN moon brightness to prevent corrupted moon rendering (C9)


## v0.31.3 (2026-05-04)

### Bug Fixes
- Clamp windFactor lower bound to prevent negative wind reversing particles (C3)


## v0.31.2 (2026-05-04)

### Bug Fixes
- 6 partially-addressed items from analysis.md Pass 9


## v0.31.1 (2026-05-04)

### Bug Fixes
- _updateSunMoonPosition dead code (C1) and NaN wind bearing (C2)


## v0.31.0 (2026-05-03)

### Features
- Integrate HA theme CSS custom properties (I9)


## v0.30.3 (2026-05-03)

### Bug Fixes
- FetchHistoryRange error handling (NB6) and animation listener cleanup (B21)


## v0.30.2 (2026-05-03)

### Bug Fixes
- ISS fetch timeout (NB1), SOC ring stroke reset (NB5), innerHTML comparison (NB3)
- Remove docs/ from tracking (gitignored)


## v0.30.1 (2026-05-03)

### Bug Fixes
- Weather particle fade loop (B23) and mesh lerp convergence (NB2)


## v0.30.0 (2026-04-20)

### Features
- Add 5-minute periodic weather refresh interval
- Overlapping fade transition eliminates blank-frame gap on weather change
- Regenerate cloud particles when coverage crosses archetype thresholds
- Snowflakes react to live wind changes in render loop
- Fog blobs react to live wind changes in render loop
- Add wind lerp for smooth acceleration/deceleration in weather particles
- Detect weather attribute changes via last_changed in getChangedEntities


## v0.29.5 (2026-04-20)

### Bug Fixes
- Rebuild dist after ts->now fix
- Replace undefined ts with now in _render() halo shimmer code


## v0.29.4 (2026-04-20)

### Bug Fixes
- Animate solar halo with lerped strength and shimmer
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js


## v0.29.3 (2026-04-20)

### Bug Fixes
- Cache wind vars once per weather update; deduplicate getVal calls in _updateUI
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Weather-fx.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js
- Solar-dashboard.js


## v0.29.2 (2026-04-19)

### Bug Fixes
- Round throughput kWh to nearest integer
- Solar-dashboard.js


## v0.29.1 (2026-04-19)

### Bug Fixes
- Cache weather params in _applyWeatherBackdrop; fix dawn backdrop bug; tighten sun/moon update to 10s


## v0.29.0 (2026-04-19)

### Features
- Add planets, Milky Way, and ISS to night sky


## v0.28.4 (2026-04-19)

### Bug Fixes
- Physics-based moon sky-wash using sin(sunElevation)


## v0.28.3 (2026-04-19)

### Bug Fixes
- Natural moon daytime visibility via sky-wash factor


## v0.28.2 (2026-04-19)

### Bug Fixes
- Hide moon disc when sun is above 5deg elevation


## v0.28.1 (2026-04-19)

### Bug Fixes
- Guard _updateSunMoonPosition against undefined hass


## v0.28.0 (2026-04-19)

### Features
- Continuous smooth transitions for all weather/day-night animations


## v0.27.0 (2026-04-19)

### Features
- Smooth sun/moon position interpolation with 60s update interval


## v0.26.0 (2026-04-19)

### Features
- Add setConfig and getStubConfig for HA card compatibility


## v0.25.6 (2026-04-19)

### Bug Fixes
- Cache DOM lookups and entity scans; move BATT_SPEC to instance; guard chart load errors


## v0.25.5 (2026-04-19)

### Bug Fixes
- Soften halo inner edge with transparent gradient stop


## v0.25.4 (2026-04-18)

### Bug Fixes
- Apply B9/B11/B21 bug fixes; revert false-positive B2


## v0.25.3 (2026-04-18)

### Bug Fixes
- Resolve all remaining non-deferred bugs (B2, B11, B14, B16, B21, B23, B24)


## v0.25.2 (2026-04-18)

### Bug Fixes
- Cache hot paths and fix graceful degradation across all modules


## v0.25.1 (2026-04-18)

### Bug Fixes
- Sun shafts radiate away from sun toward canvas center


## v0.25.0 (2026-04-18)

### Features
- Realistic directional sun shaft animation


## v0.24.1 (2026-04-18)

### Bug Fixes
- Apply quick-win bug fixes and performance improvements
- Update rain particle system documentation


## v0.24.0 (2026-04-17)

### Features
- Rebuild dist for rain intensity & wind reactivity
- Wire rain render blocks to _renderDrops
- Add _renderDrops gradient stroke helper
- Unify drop spawn with severity-driven formula
- Add RAIN_SEVERITY constant map


## v0.23.3 (2026-04-17)

### Bug Fixes
- Arc canvas height + energized flow line glow scaling with power


## v0.23.2 (2026-04-17)

### Bug Fixes
- Battery arc color updates correctly when charge/discharge state changes


## v0.23.1 (2026-04-17)

### Bug Fixes
- Arc canvas sizing to match wrap dimensions so arcs render on flow line


## v0.23.0 (2026-04-17)

### Features
- Electric arc effect on flow lines, continuous power-responsive scaling


## v0.22.1 (2026-04-17)

### Bug Fixes
- Randomise flow dot initial positions to prevent clustering


## v0.22.0 (2026-04-17)

### Features
- Expand flow particles to 20 dots with continuous 2→20 scaling


## v0.21.0 (2026-04-17)

### Features
- Continuous flow particle scaling + throughput in kWh (Ah)


## v0.20.2 (2026-04-14)

### Bug Fixes
- Screen composite halo + linear-gradient rays for professional atmospheric look


## v0.20.1 (2026-04-14)

### Bug Fixes
- Radial-gradient halo ring with inner darkening for solar and lunar halos


## v0.20.0 (2026-04-14)

### Features
- Use CHG_POWER/DISCHG_POWER sensors for Today In/Out, fall back to signed current


## v0.19.6 (2026-04-14)

### Bug Fixes
- RAF debounce chart mousemove to cap redraws at 60fps


## v0.19.5 (2026-04-14)

### Bug Fixes
- Atmospheric halo strokes, 360-degree rays, crepuscular elevation fade


## v0.19.4 (2026-04-14)

### Bug Fixes
- Cloud offscreen bounds, sun disc gradient, bloom ring, glow alpha


## v0.19.3 (2026-04-14)

### Bug Fixes
- Live charts, today totals, cloud/sun/halo visuals, sun ray origin


## v0.19.2 (2026-04-14)

### Bug Fixes
- Recognise perf commits as patch bumps, opt into Node 24 actions
- Perf/fix: pause animations on hide, debounce hass, cache chart snapshots, fix tz calc


## v0.19.1 (2026-04-13)

### Bug Fixes
- Show 0 kWh expected generation after sunset until sunrise


## v0.19.0 (2026-04-13)

### Features
- Cloud archetypes, procedural lobes, per-lobe shading, wind reactivity, y-bob
- Exclude docs folder from git tracking


## v0.18.1 (2026-04-13)

### Bug Fixes
- Correct night cloud rendering and star occlusion by clouds
- Remove implemented plans and specs
- Cloud system redesign spec
- Update README features list for weather effects improvements


## v0.18.0 (2026-04-13)

### Features
- Wind bearing drives actual particle direction
- Continuous cloud-coverage dimming via sigmoid formula
- Volumetric multi-lobe cloud rendering
- Volumetric multi-lobe cloud rendering
- Rainbow arc for rainy/pouring daytime conditions
- Solar and lunar 22-degree halo ring
- Apply decayMult to child bolt branch alpha in _drawBolt
- Branching lightning bolts with 120ms screen flash
- Bokeh hexagonal aperture blade lines
- Stratified fog layers with sine turbulence
- Hexagonal snowflake geometry with rotating arms
- Reset aurora shadowBlur inside forEach to prevent canvas state leak
- Aurora moon brightness dimming factor 0.3 → 0.65
- Smooth aurora with quadratic curves and vertical oscillation
- Star colour variance by spectral class
- Expand plan with 3 new tasks and enhancements to tasks 1/3/7
- Particle type buckets eliminate per-frame filter calls
- Add weather effects improvements implementation plan
- Add weather effects improvements design spec [skip ci]
- Add missing features and fix helpers table in README


## v0.17.6 (2026-04-13)

### Bug Fixes
- Raise diffuse sun glow alpha to show through mesh gradient backdrop


## v0.17.5 (2026-04-13)

### Bug Fixes
- Brighter diffuse sun glow for overcast conditions, wider scatter radius


## v0.17.4 (2026-04-13)

### Bug Fixes
- Use CHANGELOG entry as release body, strip commit prefixes from changelog


## v0.17.3 (2026-04-13)

### Bug Fixes
- fix: improve sun/moon glow visibility through overcast and precipitation conditions


## v0.17.2 (2026-04-09)

### Bug Fixes
- fix: compact 4-col info-row on mobile, smaller inf fonts


## v0.17.1 (2026-04-09)

### Bug Fixes
- fix: 2-col mobile layout for stat-grid and info-row at 700px


## v0.17.0 (2026-04-09)

### Features
- feat: increase sun and moon disc sizes


## v0.16.0 (2026-04-08)

### Features
- feat: add medium breakpoint (768px) with 2-column grid layout for tablets
- chore: sync hacs.json version with package.json via npm version lifecycle hook
- docs: remove hardcoded sensor.moon_phase reference, note auto-discovery
- refactor: auto-discover moon phase entity instead of hardcoding sensor.moon_phase
- docs: update README with sun/moon discs, wind-reactive particles, Moon integration


## v0.15.0 (2026-04-08)

### Features
- feat: add sun/moon discs with real positions, wind-reactive particles, moon phase
- chore: add CLAUDE.md and .claude/ to gitignore


## v0.14.0 (2026-04-07)

### Features
- feat: add priority-based weather discovery with Google preference and staleness detection


## v0.13.1 (2026-04-07)

### Bug Fixes
- fix: DST midnight calc, chemistry cell bounds, WeatherFX rAF, crosshair cleanup, entity warning


## v0.13.0 (2026-04-06)

### Features
- feat(weather): daytime backdrop boost, source indicator, dynamic opacity


## v0.12.1 (2026-04-06)

### Bug Fixes
- fix(weather): fix fog backdrop mismap and increase cloudy particle opacity
- docs: update README to reflect auto weather entity selection


## v0.12.0 (2026-04-06)

### Features
- feat(weather): auto-select freshest weather entity by last_changed


## v0.11.4 (2026-04-06)

### Bug Fixes
- fix(bugs): fix chart NaN crash on empty data and weather fade zombie RAF


## v0.11.3 (2026-04-06)

### Bug Fixes
- fix(weather): Fix backdrop and overlay consistency for day/night conditions


## v0.11.2 (2026-04-06)

### Bug Fixes
- fix(styles): Fix weather backdrop mesh gradient not rendering


## v0.11.1 (2026-04-05)

### Bug Fixes
- fix(battery): show cycle rate as per-day average from 7-day rolling window


## v0.11.0 (2026-04-05)

### Features
- feat(battery): show 7-day rolling cycle rate inline with cycle count


## v0.10.2 (2026-04-05)

### Bug Fixes
- fix(mobile): correct cell number decimal, x-axis time labels, and y-axis duplicate labels


## v0.10.1 (2026-04-05)

### Bug Fixes
- fix(charts): exclude partial current day from 30D/7D and replace flat solar estimate with 7d rolling avg


## v0.10.0 (2026-04-05)

### Features
- feat: add day/night variants for all weather conditions and overlays


## v0.9.0 (2026-04-05)

### Features
- feat: add sleet particles, windy/snowy-rainy conditions, and night overlay


## v0.8.2 (2026-04-05)

### Bug Fixes
- fix: align night backdrop gradient with particle behavior


## v0.8.1 (2026-04-05)

### Bug Fixes
- fix: resolve 6 bugs — weather particles, listener leak, card reveal, time display, chart edge cases


## v0.8.0 (2026-04-05)

### Features
- feat: add staggered arrow animation to balancing indicator text


## v0.7.0 (2026-04-05)

### Features
- feat: replace canvas balancing animation with cell bar level animation


## v0.6.2 (2026-04-04)

### Bug Fixes
- fix: use total_runtime_formatted keyword for human-readable runtime display


## v0.6.1 (2026-04-04)

### Bug Fixes
- fix: move balancing canvas to cover cells grid instead of status bar


## v0.6.0 (2026-04-04)

### Features
- feat: add canvas-based balancing energy flow animation between highest and lowest cells


## v0.5.2 (2026-04-04)

### Bug Fixes
- fix: widen LFP voltage detection range to 3.65V to avoid false NMC detection at full charge


## v0.5.1 (2026-04-04)

### Bug Fixes
- fix: remove debug logging and fix hasKeyEntities boolean check
- docs: update README with battery chemistry detection and new entity roles


## v0.5.0 (2026-04-04)

### Features
- feat: add dynamic battery chemistry detection from BMS entity with voltage-based fallback


## v0.4.11 (2026-04-04)

### Bug Fixes
- fix: handle signed POWER fallback correctly — power chart uses negative values, solar chart uses positive values


## v0.4.10 (2026-04-04)

### Bug Fixes
- fix: allow solar chart to load without SOC entity; make SOC fetch optional in loadRange
- debug: add logging to trace entity discovery and chart loading


## v0.4.9 (2026-04-04)

### Bug Fixes
- fix: re-run entity discovery until key entities (POWER, SOC) are found


## v0.4.8 (2026-04-04)

### Bug Fixes
- fix: retry chart loading after entity discovery completes


## v0.4.7 (2026-04-04)

### Bug Fixes
- fix: add entity validation guards to prevent chart errors when discovery is incomplete


## v0.4.6 (2026-04-04)

### Bug Fixes
- fix: align solar chart estimated line units with actual data for 7D/30D views


## v0.4.5 (2026-04-03)

### Bug Fixes
- fix: use statistics API for Yesterday chart to show regular intervals instead of state-change-only history


## v0.4.4 (2026-04-03)

### Bug Fixes
- fix: use > 0 instead of != null for power value fallbacks to skip zero readings


## v0.4.3 (2026-04-03)

### Bug Fixes
- fix: animateValue early return blocked zero-value power display; add CHG_POWER/DISCHG_POWER to fallback map


## v0.4.2 (2026-04-03)

### Bug Fixes
- fix: restore charging_power/discharging_power to POWER_EXCLUDE; fix power chart filter for positive-only values
- docs: add missing changelog entries for v0.1.14 and v0.1.15
- docs: fill missing changelog entries for v0.2.0 through v0.4.1
- ci: auto-update CHANGELOG.md in release workflow


## v0.4.1 (2026-04-04)

### Bug Fixes
- use explicit null checks instead of ?? for power values that can be zero

## v0.4.0 (2026-04-04)

### Features
- merge system card into battery card, use CHG_POWER/DISCHG_POWER entities, show absolute power/current

## v0.3.1 (2026-04-04)

### Bug Fixes
- exclude overly-specific power/current keyword matches in BMS discovery

## v0.3.0 (2026-04-04)

### Features
- replace hardcoded BMS entities with keyword auto-discovery and dynamic prefix fallback

### Documentation
- update README for BMS auto-discovery and multi-integration support

## v0.2.1 (2026-04-04)

### Bug Fixes
- calculate daily kWh estimate for 7D/30D solar chart instead of flat noon snapshot

## v0.2.0 (2026-04-04)

### Features
- real-time chart value updates for Live view, averages for historical views

## v0.1.15 (2026-04-03)

### Bug Fixes
- align chart estimated solar line with hero weather-adjusted estimate

## v0.1.14 (2026-04-03)

### Bug Fixes
- correct chart tooltip Y positioning and fix 30D estimated solar line

## v0.1.13 (2026-04-03)

### CI/CD
- use conventional commit-based version bumping in release workflow

## v0.1.12 (2026-04-03)

### Refactoring
- make dashboard the single source of truth for weather palettes

## v0.1.11 (2026-04-03)

### Bug Fixes
- remove duplicate altitude unit conversion (meters→km was applied twice)

## v0.1.10 (2026-04-03)

### Bug Fixes
- correct elevation property name and add weather-fx destroy method

## v0.1.9 (2026-04-03)

### Features
- make panel model, type, dimensions, and install date dynamic via helpers

## v0.1.8 (2026-04-03)

### Bug Fixes
- display SOC value as whole number in analytics

## v0.1.7 (2026-04-03)

### Bug Fixes
- remove decimal points from SOC chart labels

## v0.1.6 (2026-04-03)

### Build
- update dist with 1-decimal temperature precision

## v0.1.5 (2026-04-03)

### Bug Fixes
- display temperatures with 1 decimal precision

## v0.1.4 (2026-04-02)

### Bug Fixes
- light mode contrast, chart tooltips, estimated solar line

## v0.1.3 (2026-04-02)

### Bug Fixes
- strip Userda prefix from BMS model; display today in/out as kWh

## v0.1.2 (2026-04-02)

### Bug Fixes
- resolve multiple display bugs in solar dashboard

## v0.1.1 (2026-04-02)

### Bug Fixes
- map HA history/stats API responses to {t,v} format for charts; fix weather canvas initial size

## v0.1.0 (2026-04-02)

### Features
- solar dashboard v10 — HACS-compatible HA custom panel

### Bug Fixes
- use weatherFx.start() instead of non-existent update() method

### Documentation
- clarify HACS vs Manual installation paths in README

### CI/CD
- add GitHub Actions workflow to build and release on version tags
- auto-bump patch version and create incremental release on every push to master
