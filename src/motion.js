import BezierEasing from 'bezier-easing';

// One motion language for CSS, canvas, and Three.js cameras.
export const EASE_CSS = 'cubic-bezier(0.22, 1, 0.36, 1)';
export const EASE_STANDARD = BezierEasing(0.22, 1, 0.36, 1);

export const DURATION = Object.freeze({
  hover: 140,
  control: 180,
  panel: 320,
  chart: 480,
});
