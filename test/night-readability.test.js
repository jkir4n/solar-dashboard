import test from 'node:test';
import assert from 'node:assert/strict';
import { Scene, DirectionalLight, HemisphereLight } from 'three';
import { SkyEnvironment } from '../src/scene/sky-environment.js';
import { computeSky } from '../src/scene/sky-state.js';
import { WorldScene } from '../src/scene/world-scene.js';
import { createHouseCompound } from '../src/scene/house-compound.js';

const location = { latitudeDeg: 11, longitudeDeg: 76.9, elevationM: 400 };
const nightRain = computeSky(new Date('2026-12-30T19:20:00Z'), location, {
  weather: { condition: 'rainy', cloud_coverage: 50, visibility: 10000 },
});
const nightClear = computeSky(new Date('2026-12-30T19:20:00Z'), location, {
  weather: { condition: 'clear-night', cloud_coverage: 0, visibility: 20000 },
});
const dayClear = computeSky(new Date('2026-10-31T07:00:00Z'), location, {
  weather: { condition: 'sunny', cloud_coverage: 0, visibility: 20000 },
});

function makeWorld() {
  const doc = { addEventListener: () => {}, removeEventListener: () => {} };
  const canvas = {
    getContext: () => null,
    addEventListener: () => {},
    removeEventListener: () => {},
    ownerDocument: doc,
    getRootNode: () => doc,
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 800, height: 600 }),
    style: {},
  };
  return new WorldScene(canvas);
}

test('night skyglow stays readable in dark and light themes, including overcast weather', () => {
  const world = new Scene();
  const light = new DirectionalLight();
  const ambient = new HemisphereLight();
  const sky = new SkyEnvironment(world, light, ambient);
  for (const theme of ['dark', 'light']) {
    sky.setTheme(theme);
    for (const state of [nightRain, nightClear]) {
      sky.setState(state);
      const c = ambient.color;
      const luminance = 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
      const skyglow = luminance * ambient.intensity;
      assert.ok(ambient.intensity >= 0.8, `${theme} night ambient intensity ${ambient.intensity}`);
      assert.ok(skyglow >= 0.15, `${theme} night skyglow luminance ${skyglow.toFixed(3)}`);
    }
  }
  sky.dispose();
});

test('night fill light turns on only at night and tracks the active theme', () => {
  const w = makeWorld();
  try {
    w.setTheme('dark');
    w.setSky(nightRain);
    assert.ok(w.fillLight.intensity > 0.4, `dark night fill ${w.fillLight.intensity}`);
    w.setTheme('light');
    assert.ok(w.fillLight.intensity > 0.25, `light night fill ${w.fillLight.intensity}`);
    w.setSky(dayClear);
    assert.equal(w.fillLight.intensity, 0, 'no night fill in daylight');
  } finally {
    w.dispose();
  }
});

test('house night lighting reveals roof, panels, cells and casts warm window light', () => {
  const h = createHouseCompound({ panelConfig: { count: 6 } });
  try {
    const panels = h.group.getObjectByName('solar-panels');
    h.setNight(false, 640, 20);
    assert.equal(h.nightLight.intensity, 0);
    assert.ok(panels.material.emissiveIntensity <= 0.01);

    h.setNight(true, 640, -30);
    assert.ok(h.nightLight.intensity > 0, 'warm interior light is on at night');
    assert.ok(panels.material.emissiveIntensity > 0.1, 'solar array has a readable night sheen');

    h.setCellStates({ minCell: 1, maxCell: 14, balancing: false });
    assert.ok(h.cells[5].material.emissiveIntensity > 0.2, 'nominal cells are readable at night');
    assert.ok(h.cells[14].material.emissiveIntensity > h.cells[5].material.emissiveIntensity, 'outlier cells stay brighter than nominal');

    h.setNight(false, 640, 20);
    h.setCellStates({ minCell: 1, maxCell: 14, balancing: false });
    assert.equal(h.cells[5].material.emissiveIntensity, 0.1, 'daytime nominal cell emissive is restored');
  } finally {
    h.dispose();
  }
});
