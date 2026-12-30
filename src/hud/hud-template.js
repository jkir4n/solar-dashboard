import { t } from '../i18n.js';
import { icon, weatherIcon } from '../icons.js';
import { flowSpec } from '../flow-format.js';
import { setFlow } from '../flow.js';
import { resolveSelection } from '../hud-state.js';

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

function movePill(pill, button, { animate = true } = {}) {
  if (!pill || !button) return null;
  const x = button.offsetLeft;
  const y = button.offsetTop;
  const w = button.offsetWidth;
  const h = button.offsetHeight;
  const previousWidth = pill.offsetWidth;
  if (!animate || !previousWidth) {
    pill.style.transition = 'none';
    pill.style.width = `${w}px`;
    pill.style.height = `${h}px`;
    pill.style.transform = `translate(${x}px, ${y}px)`;
    pill.style.opacity = '1';
    return { x, y, w, h };
  }
  // Animate with transform only (scaleX from the previous width) so text never reflows or stretches.
  pill.style.transition = 'none';
  pill.style.width = `${w}px`;
  pill.style.height = `${h}px`;
  pill.style.transformOrigin = 'left center';
  pill.style.transform = `translate(${x}px, ${y}px) scaleX(${previousWidth / w})`;
  void pill.offsetWidth;
  pill.style.transition = `transform 220ms ${EASE}, opacity 160ms linear`;
  pill.style.transform = `translate(${x}px, ${y}px) scaleX(1)`;
  pill.style.opacity = '1';
  return { x, y, w, h };
}

export function createHud(root, { lang = 'en', onSelect, onCutaway, onMoreInfo, onRange, onInspectorChange } = {}) {
  const dash = root.querySelector('.dashboard-root');
  const nodes = {
    battery: root.getElementById('batteryHero'),
    solar: root.getElementById('solarCard'),
    controls: root.getElementById('controlsCard'),
    cells: root.getElementById('pack1')?.closest('.card'),
    charts: root.getElementById('chartsCard'),
    clock: root.getElementById('clock'),
    gridInfo: root.getElementById('gridInfo'),
  };
  const zones = ['solar', 'home', 'battery', 'grid'];
  const navZones = ['solar', 'battery', 'cells', 'controls', 'grid'];
  const tr = (prefix, id) => {
    if (!id) return '\u2014';
    const key = prefix + (id === 'windy-variant' ? 'windy' : id);
    const v = t(lang, key);
    return v === key ? id.replaceAll('-', ' ') : v;
  };
  const condLabel = id => tr('cond_', id);
  const qualityLabel = id => tr('quality_', id);
  const zoneLabel = zone => zone === 'cells' ? t(lang, 'cellsAll') : t(lang, zone);

  dash.innerHTML = `
  <div class="hud-shell">
    <header class="command-header">
      <div class="solar-brand">${icon('sun', { size: 22 })}<span>${t(lang, 'solar')}</span></div>
      <div class="connection-status"><i aria-hidden="true"></i><span>${t(lang, 'live')}</span></div>
      <div class="weather-anchor">
        <button type="button" id="weatherChip" class="weather-chip" aria-expanded="false" aria-controls="weatherPopover">
          <span id="weatherIcon" class="weather-chip-icon">${icon('cloud', { size: 18 })}</span>
          <span class="weather-chip-text"><span id="environmentCondition">\u2014</span><span id="environmentDetail"></span></span>
          ${icon('chevron-down', { size: 16 })}
        </button>
        <div id="weatherPopover" class="weather-popover" role="dialog" aria-label="${t(lang, 'weatherDetails')}" hidden>
          <span id="skySummary" class="weather-sky-summary">\u2014</span>
          <details class="weather-details">
            <summary>${t(lang, 'weatherDetails')}</summary>
            <dl id="weatherDetails"></dl>
            <p>${t(lang, 'atmosphericNote')}</p>
          </details>
          <button type="button" class="weather-sky-button" data-zone="sky">${icon('moon', { size: 16 })}<span>${t(lang, 'sky')}</span></button>
        </div>
      </div>
      <div id="clockSlot"></div>
    </header>

    <section class="energy-summary" aria-label="${t(lang, 'powerFlow')}">
      ${zones.map(zone => `<button type="button" class="energy-metric" data-zone="${zone}" aria-pressed="false">
        <span class="kpi-label"><i class="dot-${zone}" aria-hidden="true"></i>${zoneLabel(zone)}</span>
        <strong class="kpi-value"><number-flow id="energy-${zone}" class="kpi-flow"></number-flow><span id="energy-${zone}-na" class="nf-na kpi-flow" hidden>\u2014</span></strong>
        <small id="energy-note-${zone}"></small>
      </button>`).join('')}
    </section>

    <div class="command-stage">
      <div class="world-container">
        <canvas id="sceneCanvas" tabindex="0" aria-label="${t(lang, 'powerFlow')}"></canvas>
        <div id="sceneStatus" role="status" hidden></div>
        <div class="world-badges">
          ${zones.map(zone => `<button type="button" class="world-badge" data-zone="${zone}" id="badge-${zone}" aria-pressed="false"><i class="dot-${zone}" aria-hidden="true"></i><span>${zoneLabel(zone)}</span></button>`).join('')}
        </div>
        <nav class="scene-navigation" aria-label="${t(lang, 'equipment')}">
          <span class="nav-pill" aria-hidden="true"></span>
          <button type="button" class="nav-icon" data-zone="overview" aria-label="${t(lang, 'overview')}" title="${t(lang, 'overview')} \u00B7 1">${icon('home', { size: 18 })}</button>
          <button type="button" class="nav-icon" id="cutawayBtn" aria-label="${t(lang, 'cutaway')}" title="${t(lang, 'cutaway')} \u00B7 C" aria-pressed="false">${icon('layers', { size: 18 })}</button>
          ${navZones.map(zone => `<button type="button" data-zone="${zone}" aria-pressed="false">${zoneLabel(zone)}</button>`).join('')}
        </nav>
      </div>

      <aside class="equipment-inspector" aria-label="${t(lang, 'equipment')}">
        <div class="inspector-heading">
          <span class="inspector-grabber" aria-hidden="true"></span>
          <h2 id="inspectorTitle"></h2>
          <button type="button" id="inspectorClose" class="icon-button" aria-label="${t(lang, 'close')}" title="${t(lang, 'close')}">${icon('close', { size: 18 })}</button>
        </div>
        <div class="inspector-panels">
          ${['solar', 'battery', 'cells', 'controls', 'grid', 'home'].map(zone => `<section data-panel="${zone}" ${zone === 'solar' ? '' : 'hidden'}></section>`).join('')}
        </div>
        <button type="button" class="more-info" id="equipmentMoreInfo">${t(lang, 'moreInfo')} ${icon('arrow-up-right', { size: 14 })}</button>
      </aside>
    </div>

    <section class="analytics-dock">
      <button type="button" id="analyticsToggle" aria-expanded="true" aria-controls="analyticsContent">
        <span>${t(lang, 'analytics')}</span>${icon('chevron-down', { size: 18 })}
      </button>
      <div id="analyticsContent"></div>
    </section>

    <footer class="scene-footer">
      <span id="energyProvenance"></span>
      <span class="shortcut-hints" aria-label="${t(lang, 'shortcuts')}"><kbd>1</kbd>\u2013<kbd>6</kbd><kbd>C</kbd><kbd>A</kbd><kbd>Esc</kbd></span>
      <span id="skyQuality"></span>
    </footer>
    <div id="hudToast" class="hud-toast" role="status" aria-live="polite" hidden></div>
  </div>`;

  for (const zone of ['solar', 'battery', 'cells', 'controls']) {
    if (nodes[zone]) dash.querySelector(`[data-panel="${zone}"]`).append(nodes[zone]);
  }
  dash.querySelector('#clockSlot').append(nodes.clock);
  dash.querySelector('#analyticsContent').append(nodes.charts);

  const gridPanel = dash.querySelector('[data-panel="grid"]');
  gridPanel.innerHTML = `<p id="gridAvailability" class="panel-kicker">\u2014</p>
    <div class="panel-reading"><number-flow id="gridLivePower" class="large-reading"></number-flow><span id="gridLivePower-na" class="nf-na large-reading" hidden>\u2014</span></div>
    ${nodes.gridInfo ? '<div id="gridInfoSlot"></div>' : ''}`;
  if (nodes.gridInfo) {
    nodes.gridInfo.style.display = 'flex';
    dash.querySelector('#gridInfoSlot').replaceWith(nodes.gridInfo);
  }
  dash.querySelector('[data-panel="home"]').innerHTML = `<div class="panel-reading"><number-flow id="homeLivePower" class="large-reading"></number-flow><span id="homeLivePower-na" class="nf-na large-reading" hidden>\u2014</span></div><p class="measurement-note">${t(lang, 'power')} \u00B7 ${t(lang, 'home')}</p>`;

  const events = new AbortController();
  const signal = events.signal;
  const observers = [];
  let selected = null;
  let cutaway = false;
  let toastTimer = null;
  let drag = null;
  let autoCollapsed = false;
  let analyticsUserToggled = false;

  const inspector = dash.querySelector('.equipment-inspector');
  const nav = dash.querySelector('.scene-navigation');
  const navPill = nav.querySelector('.nav-pill');
  const weatherChip = dash.querySelector('#weatherChip');
  const weatherPopover = dash.querySelector('#weatherPopover');
  const analyticsDock = dash.querySelector('.analytics-dock');
  const analyticsToggle = dash.querySelector('#analyticsToggle');
  const heading = dash.querySelector('.inspector-heading');

  function closeWeather() {
    if (weatherPopover.hidden) return;
    weatherPopover.hidden = true;
    weatherChip.setAttribute('aria-expanded', 'false');
  }

  function positionNavPill(animate = true) {
    const active = nav.querySelector('button[data-zone].selected');
    if (!active) {
      navPill.style.opacity = '0';
      return;
    }
    movePill(navPill, active, { animate });
  }

  function setupTabPill(animate = true) {
    const tabs = dash.querySelector('.chart-tabs');
    const pill = tabs?.querySelector('.chart-tab-pill');
    const active = tabs?.querySelector('.chart-tab.active');
    if (!pill || !active) return;
    movePill(pill, active, { animate });
  }

  const select = (zone, { animatePill = true } = {}) => {
    const next = resolveSelection(zone);
    selected = next;
    if (!next) {
      inspector.classList.remove('open');
      dash.classList.remove('inspector-open');
    } else {
      dash.querySelector('#inspectorTitle').textContent = zoneLabel(next);
      dash.querySelectorAll('[data-panel]').forEach(p => { p.hidden = p.dataset.panel !== next; });
      inspector.classList.add('open');
      dash.classList.add('inspector-open');
    }
    dash.querySelectorAll('[data-zone]').forEach(b => {
      const isSelected = !!next && b.dataset.zone === next;
      b.classList.toggle('selected', isSelected);
      if (b.matches('.scene-navigation button[data-zone], .energy-metric, .world-badge')) {
        b.setAttribute('aria-pressed', String(isSelected));
      }
    });
    closeWeather();
    positionNavPill(animatePill);
    onInspectorChange?.(!!next);
  };

  dash.addEventListener('click', event => {
    const chip = event.target.closest('#weatherChip');
    if (chip) {
      const opening = weatherPopover.hidden;
      weatherPopover.hidden = !opening;
      weatherChip.setAttribute('aria-expanded', String(opening));
      return;
    }
    const zone = event.target.closest('[data-zone]')?.dataset.zone;
    if (zone) {
      select(zone);
      onSelect?.(zone);
    }
    if (event.target.closest('#cutawayBtn')) {
      cutaway = !cutaway;
      dash.querySelector('#cutawayBtn').setAttribute('aria-pressed', String(cutaway));
      onCutaway?.(cutaway);
    }
    if (event.target.closest('#inspectorClose')) select(null);
    if (event.target.closest('#equipmentMoreInfo') && selected) onMoreInfo?.(selected);
    if (event.target.closest('#analyticsToggle')) {
      analyticsUserToggled = true;
      autoCollapsed = false;
      const closed = analyticsDock.classList.toggle('collapsed');
      analyticsToggle.setAttribute('aria-expanded', String(!closed));
      if (!closed) {
        onRange?.(true);
        requestAnimationFrame(() => setupTabPill(false));
      }
    }
  }, { signal });

  // Close the weather popover when clicking anywhere else inside the card.
  root.addEventListener('click', event => {
    if (!event.target.closest('.weather-anchor')) closeWeather();
  }, { signal });

  // Sliding tab pill follows the active chart range.
  const chartTabs = dash.querySelector('.chart-tabs');
  chartTabs?.addEventListener('click', () => requestAnimationFrame(() => setupTabPill(true)), { signal });
  if (chartTabs && typeof ResizeObserver !== 'undefined') {
    const tabObserver = new ResizeObserver(() => setupTabPill(false));
    tabObserver.observe(chartTabs);
    observers.push(tabObserver);
  }
  if (typeof ResizeObserver !== 'undefined') {
    const navObserver = new ResizeObserver(() => positionNavPill(false));
    navObserver.observe(nav);
    observers.push(navObserver);
  }

  // Mobile bottom-sheet drag-to-dismiss (desktop/tablet inspector is unaffected).
  heading.addEventListener('pointerdown', event => {
    if (event.target.closest('button')) return;
    if (getComputedStyle(inspector).position !== 'fixed') return;
    drag = { id: event.pointerId, startY: event.clientY, dy: 0 };
    inspector.style.transition = 'none';
    try { heading.setPointerCapture?.(event.pointerId); } catch {}
  }, { signal });
  heading.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    drag.dy = Math.max(0, event.clientY - drag.startY);
    inspector.style.transform = `translateY(${drag.dy}px)`;
  }, { signal });
  const endDrag = event => {
    if (!drag || event.pointerId !== drag.id) return;
    const dy = drag.dy;
    drag = null;
    inspector.style.transition = '';
    inspector.style.transform = '';
    if (dy > 72) select(null);
  };
  heading.addEventListener('pointerup', endDrag, { signal });
  heading.addEventListener('pointercancel', endDrag, { signal });

  // Short containers keep the scene usable: analytics starts collapsed and can be expanded.
  const autoCollapseAnalytics = () => {
    if (analyticsUserToggled) return;
    const height = dash.clientHeight;
    if (!height) return;
    if (height < 880) {
      if (!analyticsDock.classList.contains('collapsed')) {
        analyticsDock.classList.add('collapsed');
        analyticsToggle.setAttribute('aria-expanded', 'false');
        autoCollapsed = true;
      }
    } else if (autoCollapsed) {
      analyticsDock.classList.remove('collapsed');
      analyticsToggle.setAttribute('aria-expanded', 'true');
      autoCollapsed = false;
      requestAnimationFrame(() => setupTabPill(false));
    }
  };
  if (typeof ResizeObserver !== 'undefined') {
    const rootObserver = new ResizeObserver(autoCollapseAnalytics);
    rootObserver.observe(dash);
    observers.push(rootObserver);
  }

  // Initialize with no inspector open and no zone selected.
  select(null, { animatePill: false });
  requestAnimationFrame(() => {
    autoCollapseAnalytics();
    setupTabPill(false);
    positionNavPill(false);
  });

  const fmtKw = value => value == null ? null : value / 1000;
  const fmt = value => value == null ? '\u2014' : `${(value / 1000).toFixed(2)} kW`;

  return {
    select,
    handleEscape() {
      if (!weatherPopover.hidden) {
        closeWeather();
        return true;
      }
      return false;
    },
    notify(message, tone = 'ok') {
      const toast = dash.querySelector('#hudToast');
      if (!toast) return;
      toast.textContent = message;
      toast.classList.toggle('error', tone === 'error');
      toast.hidden = false;
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { toast.hidden = true; toastTimer = null; }, 2600);
    },
    updateEnergy(state) {
      setFlow(dash.querySelector('#energy-solar'), fmtKw(state.solarW), flowSpec('kw2'), lang);
      setFlow(dash.querySelector('#energy-home'), fmtKw(state.homeW), flowSpec('kw2'), lang);
      setFlow(dash.querySelector('#energy-battery'), state.socPct, flowSpec('pct0'), lang);
      setFlow(dash.querySelector('#energy-grid'), fmtKw(state.gridW), flowSpec('kw2'), lang);
      const batteryNote = state.batteryW == null
        ? ''
        : `${t(lang, state.batteryW > 0 ? 'charging' : state.batteryW < 0 ? 'discharging' : 'idle')} ${new Intl.NumberFormat(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Math.abs(state.batteryW) / 1000)} kW`;
      dash.querySelector('#energy-note-battery').textContent = batteryNote;
      setFlow(dash.querySelector('#gridLivePower'), fmtKw(state.gridW), flowSpec('kw2'), lang);
      setFlow(dash.querySelector('#homeLivePower'), fmtKw(state.homeW), flowSpec('kw2'), lang);
      dash.querySelector('#gridAvailability').textContent = state.gridAvailable == null
        ? '\u2014'
        : state.gridAvailable ? t(lang, 'live') : t(lang, 'offline');
      dash.querySelector('#energyProvenance').textContent = state.provenance.homeW.kind === 'derived'
        ? t(lang, 'homeDerived')
        : state.homeW == null ? t(lang, 'homeUnavailable') : t(lang, 'homeMeasured');
    },
    updateWeather(snapshot) {
      const w = snapshot.effective;
      const fmtVal = (v, unit) => v == null ? '\u2014' : `${Math.round(v)}${unit}`;
      const condition = condLabel(snapshot.condition);
      dash.querySelector('#environmentCondition').textContent = condition;
      dash.querySelector('#environmentDetail').textContent = `${fmtVal(w.temperature, '\u00B0C')} \u00B7 ${qualityLabel(snapshot.quality)}`;
      dash.querySelector('#weatherIcon').innerHTML = weatherIcon(snapshot.condition, { size: 18 });
      const fields = [
        [t(lang, 'wind'), w.wind_speed, ' m/s'], [t(lang, 'gusts'), w.wind_gust_speed, ' m/s'],
        [t(lang, 'bearing'), w.wind_bearing, '\u00B0'], [t(lang, 'humidity'), w.humidity, '%'],
        [t(lang, 'cloud'), w.cloud_coverage, '%'],
        [t(lang, 'visibility'), w.visibility == null ? null : w.visibility / 1000, ' km'],
        [t(lang, 'pressure'), w.pressure, ' hPa'], [t(lang, 'dewPoint'), w.dew_point, '\u00B0C'],
        [t(lang, 'uvIndex'), w.uv_index, ''], [t(lang, 'rainRate'), w.precipitation_intensity, ' mm/h'],
        [t(lang, 'rainProbability'), w.precipitation_probability, '%'],
      ];
      const details = dash.querySelector('#weatherDetails');
      if (!details.children.length) {
        for (const [label] of fields) {
          const term = document.createElement('dt');
          const value = document.createElement('dd');
          term.textContent = label;
          details.append(term, value);
        }
      }
      fields.forEach(([, value, unit], i) => {
        details.children[i * 2 + 1].textContent = value == null ? '\u2014' : `${Number(value.toFixed(1))}${unit}`;
      });
      for (const [id, value] of [
        ['wxCondition', condition], ['wxTemp', fmtVal(w.temperature, '\u00B0C')],
        ['wxCloud', fmtVal(w.cloud_coverage, '%')], ['wxHumid', fmtVal(w.humidity, '%')],
        ['wxSource', snapshot.source || ''],
      ]) {
        const el = dash.querySelector('#' + id);
        if (el) el.textContent = value;
      }
      const wxEmojiEl = dash.querySelector('#wxEmoji');
      if (wxEmojiEl) wxEmojiEl.innerHTML = weatherIcon(snapshot.condition, { size: 28 });
    },
    updateAnchors(projected) {
      for (const zone of zones) {
        const p = projected[zone];
        const el = dash.querySelector(`#badge-${zone}`);
        if (!el) continue;
        el.hidden = !p?.visible;
        if (p) {
          el.style.left = `${p.x}px`;
          el.style.top = `${p.y}px`;
        }
      }
    },
    dispose() {
      events.abort();
      observers.forEach(observer => observer.disconnect());
      if (toastTimer) clearTimeout(toastTimer);
    },
  };
}
