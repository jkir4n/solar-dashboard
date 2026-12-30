export const HUD_STYLES = `
:host {
  display: block;
  min-width: 280px;
  height: var(--solar-dashboard-height, 100dvh);
  min-height: 480px;
  background: transparent;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", Inter, system-ui, sans-serif;
  font-feature-settings: "tnum" 1, "cv02" 1, "cv03" 1, "cv04" 1;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
}

:host([panel]) { height: 100dvh; }

.dashboard-root {
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --dur-fast: 140ms;
  --dur-control: 180ms;
  --dur-panel: 320ms;

  --bg: #f4f1ea;
  --surface: #fffdf8;
  --surface-2: #efe9dd;
  --surface-3: #e7dfd0;
  --border: rgba(31, 27, 22, 0.10);
  --border-strong: rgba(31, 27, 22, 0.18);
  --text: #1f1b16;
  --text2: #5b5247;
  --text3: #6e6458;
  --accent: #8a4d0f;
  --accent-bg: rgba(138, 77, 15, 0.10);
  --positive: #25664c;
  --positive-bg: rgba(37, 102, 76, 0.10);
  --warning: #7a5310;
  --warning-bg: rgba(122, 83, 16, 0.10);
  --danger: #a3362f;
  --danger-bg: rgba(163, 54, 47, 0.10);
  /* Legacy aliases used by inline JS state colours */
  --red: var(--danger);
  --orange: var(--warning);
  --amber: var(--warning);
  --green: var(--positive);
  --green-glow: transparent;
  --orange-glow: transparent;
  --red-glow: transparent;
  --blue: var(--flow-grid);
  --cyan: var(--flow-home);
  --secondary-text: var(--text2);

  --flow-solar: #a9741d;
  --flow-battery: #3e7f65;
  --flow-grid: #5d6f95;
  --flow-home: #4f7881;
  --flow-discharge: #a3362f;

  --chart-power: #3e7f65;
  --chart-soc: #3e7f65;
  --chart-solar: #a9741d;
  --chart-estimated: #6e6458;
  --chart-grid: rgba(31, 27, 22, 0.08);
  --chart-text: #5b5247;
  --chart-crosshair: rgba(31, 27, 22, 0.35);
  --chart-dot-outline: #fffdf8;
  --chart-tooltip-bg: #1f1b16;
  --chart-tooltip-text: #fffdf8;
  --shadow: 0 1px 2px rgba(31, 27, 22, 0.04);

  position: relative;
  isolation: isolate;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  container-type: size;
  background: var(--bg);
  color: var(--text);
  font-variant-numeric: tabular-nums;
}

.dashboard-root[data-theme="dark"] {
  --bg: #141311;
  --surface: #1c1a17;
  --surface-2: #25221e;
  --surface-3: #2e2a25;
  --border: rgba(239, 233, 222, 0.10);
  --border-strong: rgba(239, 233, 222, 0.18);
  --text: #efe9de;
  --text2: #b6ada0;
  --text3: #9a9184;
  --accent: #e0b15e;
  --accent-bg: rgba(224, 177, 94, 0.12);
  --positive: #8cc0a3;
  --positive-bg: rgba(140, 192, 163, 0.12);
  --warning: #e0b15e;
  --warning-bg: rgba(224, 177, 94, 0.12);
  --danger: #e6857b;
  --danger-bg: rgba(230, 133, 123, 0.12);
  --red: var(--danger);
  --orange: var(--warning);
  --amber: var(--warning);
  --green: var(--positive);
  --green-glow: transparent;
  --orange-glow: transparent;
  --red-glow: transparent;
  --blue: var(--flow-grid);
  --cyan: var(--flow-home);
  --secondary-text: var(--text2);

  --flow-solar: #d2b26e;
  --flow-battery: #8cb89a;
  --flow-grid: #a8b0cf;
  --flow-home: #78a6b0;
  --flow-discharge: #d66860;

  --chart-power: #8cb89a;
  --chart-soc: #8cb89a;
  --chart-solar: #d2b26e;
  --chart-estimated: #9a9184;
  --chart-grid: rgba(239, 233, 222, 0.08);
  --chart-text: #b6ada0;
  --chart-crosshair: rgba(239, 233, 222, 0.35);
  --chart-dot-outline: #1c1a17;
  --chart-tooltip-bg: #efe9de;
  --chart-tooltip-text: #141311;
  --shadow: none;
}

.dashboard-root, .dashboard-root *, .dashboard-root *::before, .dashboard-root *::after { box-sizing: border-box; }
.dashboard-root button { font: inherit; color: inherit; cursor: pointer; background: none; border: 0; }
.dashboard-root :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.dashboard-root [hidden] { display: none !important; }
.dashboard-root .icon { display: block; flex: 0 0 auto; }
.dashboard-root number-flow { color: inherit; font-variant-numeric: tabular-nums; }
.nf-na { color: inherit; font-variant-numeric: tabular-nums; }

/* ── Shell ─────────────────────────────────────────────── */
.hud-shell {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: 56px auto minmax(0, 1fr) auto 28px;
  grid-template-areas: "header" "summary" "stage" "analytics" "footer";
  height: 100%;
  min-height: 0;
}

/* ── Header ────────────────────────────────────────────── */
.command-header {
  grid-area: header;
  display: flex;
  align-items: center;
  gap: 16px;
  height: 56px;
  padding: 0 20px;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  position: relative;
  z-index: 20;
}
.solar-brand { display: flex; align-items: center; gap: 8px; font-size: 18px; font-weight: 600; color: var(--text); }
.solar-brand > .icon { color: var(--accent); }
.connection-status { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--text2); }
.connection-status i { width: 6px; height: 6px; border-radius: 50%; background: var(--positive); animation: livePulse 2.4s var(--ease) infinite; }

.weather-anchor { position: relative; margin-left: auto; }
.weather-chip {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 10px;
  border: 1px solid transparent;
  border-radius: 8px;
  color: var(--text);
  font-size: 13px;
  font-weight: 500;
  transition: background var(--dur-fast) var(--ease), border-color var(--dur-fast) var(--ease);
}
.weather-chip:hover, .weather-chip[aria-expanded="true"] { background: var(--surface-2); border-color: var(--border); }
.weather-chip-icon { display: flex; color: var(--text2); }
.weather-chip-text { display: flex; align-items: baseline; gap: 8px; min-width: 0; white-space: nowrap; }
#environmentCondition { font-size: 13px; font-weight: 500; }
#environmentDetail { font-size: 12px; color: var(--text2); }
.weather-chip > .icon { color: var(--text3); transition: transform var(--dur-control) var(--ease); }
.weather-chip[aria-expanded="true"] > .icon { transform: rotate(180deg); }
.weather-popover {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 320px;
  max-width: calc(100vw - 24px);
  padding: 16px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 12px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.16);
  z-index: 60;
}
.weather-sky-summary { display: block; font-size: 12px; color: var(--text2); margin-bottom: 8px; }
.weather-details { font-size: 12px; margin: 0 0 12px; }
.weather-details summary { display: flex; align-items: center; justify-content: space-between; padding: 6px 0; font-size: 12px; font-weight: 500; color: var(--text2); cursor: pointer; list-style: none; }
.weather-details summary::-webkit-details-marker { display: none; }
.weather-details summary::after { content: '+'; font-size: 16px; line-height: 1; color: var(--text3); }
.weather-details[open] summary::after { content: '\u2212'; }
.weather-details dl { display: grid; grid-template-columns: 1fr auto; gap: 8px 12px; margin: 8px 0; }
.weather-details dt { font-size: 12px; color: var(--text2); }
.weather-details dd { margin: 0; font-size: 12px; font-weight: 500; text-align: right; }
.weather-details p { margin: 8px 0 0; font-size: 12px; line-height: 1.5; color: var(--text3); }
.weather-sky-button { display: inline-flex; align-items: center; gap: 8px; height: 32px; padding: 0 10px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface-2); font-size: 12px; font-weight: 500; }
.weather-sky-button:hover { background: var(--surface-3); }
#clockSlot { flex: 0 0 auto; }
#clock { font-size: 12px; font-weight: 500; color: var(--text2); white-space: nowrap; }

/* ── KPI strip ─────────────────────────────────────────── */
.energy-summary {
  grid-area: summary;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: 12px 20px 0;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
}
.energy-metric {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  min-width: 0;
  padding: 10px 16px;
  border-right: 1px solid var(--border);
  text-align: left;
  transition: background var(--dur-fast) var(--ease);
}
.energy-metric:last-child { border-right: 0; }
.energy-metric:hover { background: var(--surface-2); }
.energy-metric.selected { background: var(--surface-2); box-shadow: inset 0 -2px 0 var(--accent); }
.kpi-label { display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 500; color: var(--text2); }
.kpi-value { display: flex; align-items: baseline; min-height: 26px; margin: 6px 0 2px; }
.kpi-flow { display: inline-block; font-size: 28px; font-weight: 600; line-height: 1; letter-spacing: -0.02em; }
.kpi-flow::part(suffix) { font-size: 15px; font-weight: 500; color: var(--text2); margin-left: 2px; letter-spacing: 0; }
.energy-metric small { display: block; min-height: 16px; font-size: 12px; color: var(--text2); }

[class^="dot-"] { display: inline-block; width: 6px; height: 6px; border-radius: 50%; flex: 0 0 auto; }
.dot-solar { background: var(--flow-solar); }
.dot-home { background: var(--flow-home); }
.dot-battery { background: var(--flow-battery); }
.dot-grid { background: var(--flow-grid); }

/* ── Command stage ─────────────────────────────────────── */
.command-stage { grid-area: stage; display: flex; gap: 16px; min-height: 0; min-width: 0; padding: 12px 20px 0; position: relative; }
.world-container { position: relative; flex: 1 1 auto; min-width: 0; min-height: 0; border-radius: 12px; overflow: hidden; background: var(--surface-2); }
#sceneCanvas { display: block; width: 100%; height: 100%; touch-action: none; outline-offset: -2px; }
#sceneStatus {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: min(360px, calc(100% - 32px));
  padding: 16px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  color: var(--text2);
  font-size: 13px;
  text-align: center;
  z-index: 8;
}

.world-badges { position: absolute; inset: 0; z-index: 2; overflow: hidden; pointer-events: none; }
.world-badge {
  position: absolute;
  transform: translate(-50%, -100%);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px;
  pointer-events: auto;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  color: var(--text);
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.10);
  transition: background var(--dur-fast) var(--ease), border-color var(--dur-fast) var(--ease);
}
.world-badge:not(.selected) { display: none; }
.world-badge:hover { background: var(--surface-2); }
.world-badge.selected { display: inline-flex; border-color: var(--accent); }
.world-badge::after { content: ''; position: absolute; top: 100%; left: 50%; width: 1px; height: 10px; background: var(--border-strong); }

.scene-navigation {
  position: absolute;
  left: 12px;
  bottom: 12px;
  z-index: 4;
  display: flex;
  align-items: center;
  gap: 2px;
  max-width: calc(100% - 24px);
  padding: 4px;
  overflow-x: auto;
  scrollbar-width: none;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}
.scene-navigation::-webkit-scrollbar { display: none; }
.nav-pill {
  position: absolute;
  left: 0;
  top: 0;
  width: 0;
  height: 32px;
  border: 1px solid var(--border);
  border-radius: 7px;
  background: var(--surface-2);
  opacity: 0;
  pointer-events: none;
  z-index: 0;
}
.scene-navigation button {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 0 12px;
  border-radius: 7px;
  color: var(--text2);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  transition: color var(--dur-fast) var(--ease);
}
.scene-navigation button:hover { color: var(--text); }
.scene-navigation button.selected { color: var(--text); font-weight: 600; }
.scene-navigation button.nav-icon { width: 32px; padding: 0; }
.scene-navigation button.nav-icon[aria-pressed="true"] { background: var(--surface-2); color: var(--text); }

/* ── Inspector ─────────────────────────────────────────── */
.equipment-inspector {
  display: none;
  flex: 0 0 344px;
  width: 344px;
  min-height: 0;
  max-height: 100%;
  flex-direction: column;
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  box-shadow: var(--shadow);
  z-index: 9;
}
.equipment-inspector.open { display: flex; }
.inspector-heading { position: relative; display: flex; align-items: center; gap: 8px; flex-shrink: 0; padding: 12px 12px 8px 16px; }
.inspector-grabber { display: none; }
#inspectorTitle { flex: 1; min-width: 0; margin: 0; font-size: 20px; font-weight: 600; letter-spacing: -0.01em; color: var(--text); }
.icon-button { display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 8px; color: var(--text2); transition: background var(--dur-fast) var(--ease), color var(--dur-fast) var(--ease); }
.icon-button:hover { background: var(--surface-2); color: var(--text); }
.inspector-panels { flex: 1; min-height: 0; padding: 4px 16px 16px; overflow-y: auto; overflow-x: hidden; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: var(--border-strong) transparent; }
.inspector-panels .card { margin: 0 !important; padding: 0 !important; background: transparent !important; border: 0 !important; box-shadow: none !important; opacity: 1 !important; transform: none !important; overflow: visible; }
.inspector-panels #batteryHero > .section-title,
.inspector-panels #solarCard > .section-title,
.inspector-panels #controlsCard > .section-title,
.inspector-panels #chartsCard > .section-title { display: none; }
.more-info { display: flex; align-items: center; justify-content: flex-end; gap: 6px; flex-shrink: 0; padding: 12px 16px; border-top: 1px solid var(--border); color: var(--text2); font-size: 12px; font-weight: 500; transition: background var(--dur-fast) var(--ease), color var(--dur-fast) var(--ease); }
.more-info:hover { background: var(--surface-2); color: var(--text); }

/* ── Inspector components ──────────────────────────────── */
.batt-ring-wrap { position: relative; width: 176px; height: 176px; margin: 4px auto 0; }
.batt-ring-wrap svg { display: block; width: 100%; height: 100%; }
.batt-ring { transform: rotate(-90deg); transform-origin: center; }
.batt-soc-overlay { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; pointer-events: none; }
.batt-soc-overlay number-flow { font-size: 38px; font-weight: 600; letter-spacing: -0.02em; }
.batt-soc-overlay .nf-na { font-size: 38px; font-weight: 600; }
.batt-soc-overlay number-flow::part(suffix) { margin-left: 2px; font-size: 0.5em; font-weight: 500; color: var(--text2); letter-spacing: 0; }
.batt-status-pill { display: inline-flex; align-items: center; gap: 8px; margin-top: 12px; padding: 6px 12px; border-radius: 999px; background: var(--surface-2); font-size: 12px; font-weight: 500; }
#battStatusDot { width: 6px; height: 6px; border-radius: 50%; flex: 0 0 auto; }
.batt-zone-label { margin: 16px 0 4px; font-size: 12px; font-weight: 500; color: var(--text2); }

.stat-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 12px; margin: 12px 0; }
.stat-item { min-width: 0; text-align: left; }
.stat-val { display: block; font-size: 16px; font-weight: 600; line-height: 1.2; color: var(--text); }
.stat-val::part(suffix) { margin-left: 1px; font-size: 12px; font-weight: 500; color: var(--text2); }
.stat-label { margin-top: 2px; font-size: 12px; color: var(--text2); }
.stat-divider { height: 1px; margin: 12px 0; background: var(--border); }
.info-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 12px; }
.inf { min-width: 0; text-align: left; }
.inf-v { font-size: 13px; font-weight: 500; line-height: 1.3; color: var(--text); }
.inf-k { margin-top: 2px; font-size: 12px; color: var(--text2); }

.weather-hero { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; padding: 4px 0 12px; border-bottom: 1px solid var(--border); }
.weather-hero-icon { display: flex; align-items: center; justify-content: center; flex: 0 0 auto; width: 36px; height: 36px; border-radius: 8px; background: var(--surface-2); color: var(--text2); }
.weather-hero-body { flex: 1; min-width: 0; }
.weather-hero-top { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.weather-hero-condition { font-size: 14px; font-weight: 500; }
.weather-hero-temp { font-size: 16px; font-weight: 600; }
.weather-hero-sub { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; margin-top: 2px; font-size: 12px; color: var(--text2); }
.weather-hero-source { font-size: 12px; color: var(--text3); }

.sol-actual-row { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; }
.sol-output { display: inline-flex; align-items: baseline; color: var(--flow-solar); font-size: 28px; font-weight: 600; line-height: 1; letter-spacing: -0.02em; }
.sol-output number-flow { font-size: 28px; font-weight: 600; letter-spacing: -0.02em; }
.sol-output .nf-na { font-size: 28px; font-weight: 600; }
.sol-output number-flow::part(suffix) { margin-left: 2px; font-size: 15px; font-weight: 500; color: var(--text2); letter-spacing: 0; }
.sol-output-label { font-size: 13px; color: var(--text2); }
.sol-night { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 500; color: var(--text2); }
.sol-night .icon { color: var(--accent); }
.sol-perf-chip { display: inline-flex; align-items: center; gap: 4px; padding: 3px 8px; border-radius: 6px; background: var(--surface-2); color: var(--text2); font-size: 12px; font-weight: 500; }
.sol-perf-chip.optimal { background: var(--positive-bg); color: var(--positive); }
.sol-perf-chip.moderate { background: var(--warning-bg); color: var(--warning); }
.sol-perf-chip.low { background: var(--surface-2); color: var(--text2); }
.sol-estimated-row { display: flex; align-items: baseline; gap: 8px; margin-top: 6px; }
.sol-estimated { display: inline-block; color: var(--warning); font-size: 16px; font-weight: 600; }
.sol-estimated number-flow { font-size: 16px; font-weight: 600; }
.sol-estimated number-flow::part(suffix) { font-size: 12px; font-weight: 500; color: var(--text2); }
.sol-generated-row { display: flex; align-items: baseline; gap: 6px; flex-wrap: wrap; margin-top: 6px; font-size: 12px; color: var(--text2); }
.sol-generated-value { color: var(--positive); font-size: 13px; font-weight: 500; }
.sol-generated-value number-flow { font-size: 13px; font-weight: 500; }
.sol-generated-value number-flow::part(suffix) { font-size: 12px; font-weight: 500; color: var(--text2); }
.health-bar { height: 6px; margin: 12px 0 6px; border-radius: 3px; background: var(--surface-2); overflow: hidden; }
.health-fill { height: 100%; border-radius: 3px; background: var(--positive); }
.sol-health-row { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; font-weight: 500; }
.sol-health-pct { color: var(--positive); }
.sol-deg-pct { color: var(--danger); }

.ctrl { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 0; border-bottom: 1px solid var(--border); }
.ctrl:last-child { border-bottom: 0; }
.ctrl > div:first-child { min-width: 0; }
.ctrl-name { font-size: 14px; font-weight: 500; color: var(--text); }
.ctrl-desc { margin-top: 2px; font-size: 12px; line-height: 1.45; color: var(--text2); }
.ctrl-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
.ctrl-badge { padding: 2px 8px; border-radius: 6px; background: var(--surface-2); color: var(--text2); font-size: 12px; font-weight: 500; white-space: nowrap; }
.ctrl-badge.active { background: var(--positive-bg); color: var(--positive); }
.ctrl-badge.armed { background: var(--warning-bg); color: var(--warning); }

.toggle { position: relative; display: inline-flex; flex: 0 0 auto; width: 44px; height: 26px; cursor: pointer; }
.toggle input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; z-index: 2; }
.slider { position: absolute; inset: 0; border-radius: 13px; background: var(--surface-3); transition: background var(--dur-fast) var(--ease); pointer-events: none; }
.slider::before { content: ''; position: absolute; left: 3px; top: 3px; width: 20px; height: 20px; border-radius: 50%; background: var(--surface); box-shadow: 0 1px 2px rgba(0, 0, 0, 0.20); transition: transform var(--dur-control) var(--ease); }
.toggle input:checked + .slider { background: var(--positive); }
.toggle input:checked + .slider::before { transform: translateX(18px); background: #fff; }
.toggle input:focus-visible + .slider { outline: 2px solid var(--accent); outline-offset: 2px; }
.toggle input:disabled + .slider { opacity: 0.45; }

.ctrl-stepper { display: flex; align-items: center; gap: 4px; }
.step-btn { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface-2); color: var(--text); font-size: 16px; transition: background var(--dur-fast) var(--ease); }
.step-btn:hover { background: var(--surface-3); }
.step-btn:disabled { opacity: 0.45; }
.step-val { min-width: 40px; text-align: center; font-size: 13px; font-weight: 600; }

.cells-grid { display: grid; grid-template-columns: 1fr; gap: 16px; }
.cells-pack-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; font-size: 12px; color: var(--text2); }
.cells-pack-temp { font-size: 13px; font-weight: 500; color: var(--text); }
.cells-pack-temp number-flow { font-size: 13px; font-weight: 500; }
.cells-pack-temp number-flow::part(suffix) { font-size: 12px; font-weight: 500; color: var(--text2); }
#pack2Card { padding-top: 16px; border-top: 1px solid var(--border); }
.cell-row-item { display: flex; align-items: center; gap: 8px; padding: 4px 6px; border-radius: 6px; transition: background var(--dur-fast) var(--ease); }
.cell-row-item:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
.cell-row-item.cell-3d-hover { background: var(--accent-bg); }
.cell-id { display: inline-flex; align-items: center; gap: 2px; width: 38px; flex: 0 0 auto; font-size: 12px; font-weight: 500; color: var(--text2); }
.cell-bar-bg { flex: 1; height: 8px; border-radius: 4px; background: var(--surface-2); overflow: hidden; }
.cell-bar { height: 100%; border-radius: 4px; background: var(--flow-battery); }
.cell-row-item.cell-high .cell-bar { background: var(--danger); }
.cell-row-item.cell-low .cell-bar { background: var(--flow-grid); }
.cell-val { width: 56px; flex: 0 0 auto; text-align: right; font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; }
.cell-tag { display: inline-flex; align-items: center; }
.cell-tag.high { color: var(--danger); }
.cell-tag.low { color: var(--flow-grid); }
.cell-row-item.cell-high .cell-val { color: var(--danger); }
.cell-row-item.cell-low .cell-val { color: var(--flow-grid); }
.cell-high-balancing { box-shadow: inset 0 0 0 1px var(--danger); }
.cell-low-balancing { box-shadow: inset 0 0 0 1px var(--flow-grid); }

.bal-panel { margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--border); }
.bal-indicator { display: flex; align-items: center; justify-content: center; gap: 4px; flex-wrap: wrap; font-size: 13px; font-weight: 500; color: var(--text); }
.bal-arrow { color: var(--text3); }
.bal-status { display: flex; align-items: center; justify-content: center; gap: 6px; margin-top: 6px; text-align: center; font-size: 12px; font-weight: 500; color: var(--text2); }
.bal-delta { display: inline-flex; align-items: baseline; gap: 2px; }
.bal-delta number-flow { font-size: 12px; font-weight: 600; }
.delta-trend { display: inline-flex; align-items: center; font-size: 12px; font-weight: 600; }
.delta-trend.closing { color: var(--positive); }
.delta-trend.widening { color: var(--danger); }
.delta-trend.stable { color: var(--text3); }

.panel-kicker { margin: 0 0 8px; font-size: 12px; color: var(--text2); }
.panel-reading { display: flex; align-items: baseline; min-height: 40px; margin: 8px 0 12px; }
.large-reading { display: inline-block; font-size: 32px; font-weight: 600; line-height: 1; letter-spacing: -0.02em; }
.large-reading::part(suffix) { margin-left: 2px; font-size: 16px; font-weight: 500; color: var(--text2); letter-spacing: 0; }
.measurement-note { margin: 8px 0 0; font-size: 12px; color: var(--text2); }
.grid-meta { display: flex; gap: 16px; font-size: 13px; font-weight: 500; color: var(--text); }

/* ── Analytics dock ────────────────────────────────────── */
.analytics-dock {
  grid-area: analytics;
  display: flex;
  flex-direction: column;
  min-height: 0;
  height: clamp(232px, 34vh, 340px);
  height: clamp(232px, 34cqh, 340px);
  margin: 12px 20px 0;
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
}
.analytics-dock.collapsed { height: 44px; }
.analytics-dock.collapsed #analyticsContent { display: none; }
#analyticsToggle { display: flex; align-items: center; justify-content: space-between; flex-shrink: 0; width: 100%; height: 44px; padding: 0 16px; color: var(--text); font-size: 14px; font-weight: 600; }
#analyticsToggle > span:first-child { flex: 1; text-align: left; }
#analyticsToggle .icon { color: var(--text2); transition: transform var(--dur-control) var(--ease); }
.analytics-dock.collapsed #analyticsToggle .icon { transform: rotate(-90deg); }
#analyticsContent { display: flex; flex: 1; flex-direction: column; min-height: 0; padding: 0 16px 12px; }
#chartsCard { display: flex; flex: 1; flex-direction: column; min-height: 0; margin: 0 !important; padding: 0 !important; background: transparent !important; border: 0 !important; box-shadow: none !important; }
#chartsCard > .section-title { display: none; }

.chart-tabs { position: relative; display: inline-flex; align-self: flex-start; flex-shrink: 0; gap: 2px; margin-bottom: 8px; padding: 4px; background: var(--surface-2); border: 1px solid var(--border); border-radius: 10px; }
.chart-tab-pill { position: absolute; left: 0; top: 0; width: 0; height: 28px; border: 1px solid var(--border); border-radius: 7px; background: var(--surface); box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06); opacity: 0; pointer-events: none; z-index: 0; }
.chart-tab { position: relative; z-index: 1; height: 28px; padding: 0 12px; border-radius: 7px; color: var(--text2); font-size: 12px; font-weight: 500; white-space: nowrap; transition: color var(--dur-fast) var(--ease); }
.chart-tab:hover { color: var(--text); }
.chart-tab.active { color: var(--text); font-weight: 600; }

.chart-grid { display: grid; flex: 1; min-height: 0; grid-template-columns: minmax(0, 1.9fr) minmax(0, 1fr); grid-template-rows: minmax(0, 1fr) minmax(0, 1fr); grid-template-areas: "power soc" "power solar"; gap: 4px 20px; }
.chart-wrap--power { grid-area: power; }
.chart-wrap--soc { grid-area: soc; }
.chart-wrap--solar { grid-area: solar; }
.chart-wrap { position: relative; display: flex; flex-direction: column; min-width: 0; min-height: 0; }
.chart-title { flex-shrink: 0; font-size: 12px; font-weight: 500; line-height: 1.2; color: var(--text2); }
.chart-value { position: absolute; right: 0; top: 0; font-size: 13px; font-weight: 600; color: var(--text); font-variant-numeric: tabular-nums; }
.chart-wrap canvas { display: block; flex: 1 1 auto; width: 100%; height: 100%; min-height: 0; }
.chart-legend { display: flex; align-items: center; flex-shrink: 0; gap: 12px; margin-top: 4px; font-size: 12px; color: var(--text2); }
.chart-legend-item { display: inline-flex; align-items: center; gap: 4px; }
.legend-swatch { display: inline-block; width: 8px; height: 8px; border-radius: 2px; }
.legend-actual .legend-swatch { background: var(--chart-solar); }
.legend-estimated .legend-swatch { background: var(--chart-estimated); }

/* ── Footer & toast ────────────────────────────────────── */
.scene-footer { grid-area: footer; display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 28px; padding: 0 20px; color: var(--text3); font-size: 12px; }
.scene-footer > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.scene-footer > span:nth-child(1), .scene-footer > span:nth-child(3) { flex: 1 1 0; }
.scene-footer > span:nth-child(3) { text-align: right; }
.shortcut-hints { display: inline-flex; align-items: center; flex: 0 0 auto; gap: 4px; color: var(--text3); }
.dashboard-root kbd { padding: 3px 5px; border: 1px solid var(--border-strong); border-radius: 4px; background: var(--surface); color: var(--text2); font-family: inherit; font-size: 12px; line-height: 1; }

.hud-toast {
  position: absolute;
  left: 50%;
  bottom: 64px;
  transform: translateX(-50%);
  z-index: 70;
  max-width: calc(100% - 32px);
  padding: 8px 14px;
  border-radius: 8px;
  background: var(--text);
  color: var(--surface);
  font-size: 12px;
  font-weight: 500;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.20);
}
.hud-toast.error { background: var(--danger); color: #fff; }

.conn-lost-banner {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 16px;
  background: var(--danger);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
}
.conn-lost-banner::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: #fff; animation: livePulse 1.5s var(--ease) infinite; }

@keyframes livePulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }

.batt-status-row { display: flex; justify-content: center; }
.batt-soc-overlay number-flow { color: var(--text); }
.sol-output.sol-output-empty > number-flow,
.sol-output.sol-output-empty > .nf-na { display: none !important; }
.sol-output .sol-night { display: none; }
.sol-output.sol-output-empty .sol-night { display: inline-flex; }
.night-icon { display: inline-flex; align-items: center; justify-content: center; color: var(--text2); }
.cells-pack-title { margin: 0 0 6px; font-size: 14px; font-weight: 600; color: var(--text); }
.inf-v::part(suffix) { margin-left: 1px; font-size: 12px; font-weight: 500; color: var(--text2); }
.bal-switch-row { display: flex; align-items: center; gap: 6px; }
.bal-switch-label { font-size: 12px; font-weight: 500; color: var(--text2); }
.bal-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--text3); flex: 0 0 auto; }
.ctrl.is-pending .toggle, .ctrl.is-pending .ctrl-stepper { opacity: 0.55; }
.ctrl.is-error { animation: errorShake 360ms var(--ease); }
@keyframes errorShake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-4px); }
  40% { transform: translateX(4px); }
  60% { transform: translateX(-2px); }
  80% { transform: translateX(2px); }
}

/* ── Tablet / medium containers (768–1199px) ───────────── */
@container (min-width: 768px) and (max-width: 1199px) {
  .command-header { padding: 0 16px; }
  .energy-summary { margin: 12px 16px 0; }
  .command-stage { padding: 12px 16px 0; }
  .equipment-inspector {
    position: absolute;
    top: 12px;
    right: 16px;
    bottom: 0;
    visibility: hidden;
    opacity: 0;
    width: min(340px, 42%);
    flex: none;
    max-height: none;
    z-index: 12;
    box-shadow: -8px 0 24px rgba(0, 0, 0, 0.16);
    transition: opacity var(--dur-panel) var(--ease), visibility 0s linear var(--dur-panel);
  }
  .equipment-inspector.open { display: flex; visibility: visible; opacity: 1; transition: opacity var(--dur-panel) var(--ease); }
  .inspector-open .scene-navigation { right: calc(min(340px, 42%) + 16px); max-width: none; }
  .inspector-open .scene-navigation button { padding: 0 8px; font-size: 12px; }
  .analytics-dock { margin: 12px 16px 0; }
  .scene-footer { padding: 0 16px; }
  .shortcut-hints { display: none; }
}

/* Short desktop/tablet containers: expanded analytics overlays the stage instead of crushing it */
@container (max-height: 879px) and (min-width: 768px) {
  .analytics-dock:not(.collapsed) {
    position: absolute;
    left: 16px;
    right: 16px;
    bottom: 28px;
    height: min(60cqh, 340px);
    margin: 0;
    z-index: 30;
    box-shadow: 0 -8px 28px rgba(0, 0, 0, 0.18);
  }
}

/* ── Mobile containers (< 768px) ───────────────────────── */
@container (max-width: 767px) {
  .hud-shell { display: flex; flex-direction: column; height: 100%; padding-bottom: 16px; overflow-y: auto; overflow-x: hidden; }
  .command-header { position: sticky; top: 0; flex-shrink: 0; gap: 8px; padding: 0 12px; }
  .weather-anchor { margin-left: auto; }
  .weather-popover { position: fixed; top: 60px; left: 12px; right: 12px; width: auto; max-width: none; }
  .energy-summary { flex-shrink: 0; margin: 12px 12px 0; }
  .energy-metric { padding: 10px 10px; }
  .kpi-flow { font-size: 22px; }
  .kpi-flow::part(suffix) { font-size: 12px; }
  .command-stage { display: block; flex-shrink: 0; padding: 12px 12px 0; }
  .world-container { height: clamp(260px, 42cqh, 400px); }
  .world-badges { display: none; }
  .scene-navigation { left: 8px; right: 8px; bottom: 8px; max-width: calc(100% - 16px); }
  .scene-navigation button { padding: 0 8px; font-size: 12px; }
  .equipment-inspector {
    position: fixed;
    top: auto;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    visibility: hidden;
    pointer-events: none;
    width: 100%;
    max-height: 60cqh;
    transform: translateY(105%);
    border-radius: 16px 16px 0 0;
    border-left: 0;
    border-right: 0;
    border-bottom: 0;
    z-index: 50;
    box-shadow: 0 -12px 32px rgba(0, 0, 0, 0.24);
    transition: transform var(--dur-panel) var(--ease), visibility 0s linear var(--dur-panel);
  }
  .equipment-inspector.open { display: flex; visibility: visible; pointer-events: auto; transform: translateY(0); transition: transform var(--dur-panel) var(--ease); }
  .inspector-heading { touch-action: none; cursor: grab; padding: 16px 12px 8px 16px; }
  .inspector-grabber { display: block; position: absolute; left: 50%; top: 6px; width: 36px; height: 4px; margin-left: -18px; border-radius: 2px; background: var(--border-strong); }
  #inspectorTitle { font-size: 18px; }
  .more-info { padding-bottom: calc(12px + env(safe-area-inset-bottom)); }
  .step-btn { width: 44px; height: 44px; }
  .analytics-dock { flex-shrink: 0; height: auto; margin: 12px 12px 0; }
  .analytics-dock.collapsed { height: 44px; }
  #analyticsContent { padding: 0 12px 12px; }
  .chart-grid { grid-template-columns: minmax(0, 1fr); grid-template-rows: none; grid-template-areas: "power" "soc" "solar"; gap: 16px; }
  .chart-wrap--power { height: 180px; }
  .chart-wrap--soc, .chart-wrap--solar { height: 132px; }
  .scene-footer { flex-wrap: wrap; flex-shrink: 0; min-height: 0; margin-top: 12px; padding: 0 12px; white-space: normal; }
  .scene-footer > span { flex: 1 1 100%; overflow: visible; white-space: normal; text-overflow: clip; }
}

@container (max-width: 520px) {
  .connection-status { display: none; }
  #clockSlot { display: none; }
  .kpi-label { gap: 6px; }
  .energy-metric { padding: 10px 8px; }
  .kpi-flow { font-size: 20px; }
  .weather-chip-text { gap: 4px; }
  #environmentDetail { max-width: 112px; overflow: hidden; text-overflow: ellipsis; }
}

@media (prefers-reduced-motion: reduce) {
  .dashboard-root *, .dashboard-root *::before, .dashboard-root *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
}
`;
