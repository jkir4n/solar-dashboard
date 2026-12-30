import test from 'node:test';
import assert from 'node:assert/strict';
import { L, t } from '../src/i18n.js';
import { HUD_KEYS } from '../src/i18n-weather.js';
import { conditions } from '../dev/fixtures.js';

test('every locale carries the new HUD labels', () => {
  assert.ok(Array.isArray(HUD_KEYS) && HUD_KEYS.includes('cutaway') && HUD_KEYS.includes('overview'));
  for (const lang of Object.keys(L)) {
    for (const key of HUD_KEYS) {
      assert.ok(typeof L[lang][key] === 'string' && L[lang][key].length > 0, `${lang}.${key}`);
    }
  }
  assert.equal(t('de', 'cutaway'), 'Schnitt');
});

test('hud selection clears the inspector for overview/sky and selects real zones', async () => {
  const { resolveSelection } = await import('../src/hud-state.js');
  assert.equal(resolveSelection('overview'), null);
  assert.equal(resolveSelection('sky'), null);
  assert.equal(resolveSelection(null), null);
  assert.equal(resolveSelection(''), null);
  assert.equal(resolveSelection('battery'), 'battery');
  assert.equal(resolveSelection('solar'), 'solar');
});

test('all weather conditions map to line icons from one set', async () => {
  const { icon, weatherIcon, WEATHER_ICONS } = await import('../src/icons.js');
  const svg = icon('sun');
  assert.match(svg, /^<svg /);
  assert.match(svg, /aria-hidden="true"/);
  assert.match(svg, /stroke-width="1\.5"/);
  for (const condition of conditions) {
    assert.ok(WEATHER_ICONS[condition], `missing icon for ${condition}`);
    assert.match(weatherIcon(condition), /^<svg /);
  }
  assert.doesNotMatch(weatherIcon('sunny'), /[\u{1F000}-\u{1FAFF}\u2600-\u27BF]/u);
});

test('number-flow formatting specs are centralized', async () => {
  const { flowSpec, isFiniteNumber } = await import('../src/flow-format.js');
  assert.deepEqual(flowSpec('kw2'), { format: { minimumFractionDigits: 2, maximumFractionDigits: 2 }, prefix: '', suffix: ' kW' });
  assert.deepEqual(flowSpec('pct0'), { format: { maximumFractionDigits: 0 }, prefix: '', suffix: '%' });
  assert.deepEqual(flowSpec('v2').suffix, ' V');
  assert.deepEqual(flowSpec('kwh1').suffix, ' kWh');
  assert.equal(flowSpec('w0').format.maximumFractionDigits, 0);
  assert.throws(() => flowSpec('missing'));
  assert.equal(isFiniteNumber(null), false);
  assert.equal(isFiniteNumber(undefined), false);
  assert.equal(isFiniteNumber(NaN), false);
  assert.equal(isFiniteNumber(0), true);
  assert.equal(isFiniteNumber(-12.5), true);
});

test('one standard easing curve is shared by JS motion', async () => {
  const { EASE_STANDARD, EASE_CSS } = await import('../src/motion.js');
  assert.equal(EASE_CSS, 'cubic-bezier(0.22, 1, 0.36, 1)');
  assert.equal(EASE_STANDARD(0), 0);
  assert.equal(EASE_STANDARD(1), 1);
  assert.ok(EASE_STANDARD(0.5) > 0.5);
  let previous = 0;
  for (let i = 1; i <= 20; i++) {
    const value = EASE_STANDARD(i / 20);
    assert.ok(value >= previous);
    previous = value;
  }
});

test('chart x-axis labels keep a minimum spacing', async () => {
  const { pickLabelStep } = await import('../src/chart-utils.js');
  assert.equal(pickLabelStep(10, 600), 1);
  assert.equal(pickLabelStep(200, 300), 40);
  assert.equal(pickLabelStep(0, 300), 1);
  assert.ok(pickLabelStep(300, 260) > pickLabelStep(300, 600));
});
