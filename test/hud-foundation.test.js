import test from 'node:test';
import assert from 'node:assert/strict';
import { HUD_STYLES } from '../src/hud/hud-styles.js';

test('HUD defines theme/chart tokens and drops full-surface blur and color washes', () => {
  for (const token of ['--bg', '--surface', '--surface-2', '--text', '--text2', '--text3', '--accent',
    '--chart-grid', '--chart-text', '--chart-power', '--chart-soc', '--chart-solar', '--chart-estimated']) {
    assert.ok(HUD_STYLES.includes(`${token}:`), `missing ${token}`);
  }
  assert.ok(HUD_STYLES.includes('@container'), 'layout should use container queries');
  assert.ok(!HUD_STYLES.includes('radial-gradient'), 'no background color wash');
  assert.ok(!HUD_STYLES.includes('backdrop-filter'), 'no blurred glass surfaces over the live scene');
  assert.ok(!/min-height:\s*720px/.test(HUD_STYLES), 'no fixed 720px minimum that overflows short containers');
  assert.ok(!/calc\(100%\s*-\s*350px\)/.test(HUD_STYLES), 'inspector must not be height-crushed');
});

test('HUD typography stays at 12px or above with sentence-case labels', () => {
  const sizes = [...HUD_STYLES.matchAll(/font-size:\s*([0-9.]+)px/g)].map(m => Number(m[1]));
  assert.ok(sizes.length > 0);
  assert.ok(Math.min(...sizes) >= 12, `minimum font-size is ${Math.min(...sizes)}px`);
  assert.ok(!/text-transform:\s*uppercase/.test(HUD_STYLES), 'no uppercase labels');
  assert.ok(!/letter-spacing:\s*1(\.5)?px/.test(HUD_STYLES), 'no wide tracked labels');
});

test('HUD toggle controls keep a real focusable input', () => {
  assert.ok(/\.toggle input/.test(HUD_STYLES));
  assert.ok(!/\.toggle input\s*\{[^}]*display:\s*none/.test(HUD_STYLES), 'toggle inputs must not be display:none');
  assert.ok(!/\.toggle input\s*\{[^}]*visibility:\s*hidden/.test(HUD_STYLES));
});
