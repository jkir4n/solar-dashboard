import 'number-flow';
import { isFiniteNumber } from './flow-format.js';

function fallbackFor(element) {
  const next = element.nextElementSibling;
  return next?.classList.contains('nf-na') ? next : null;
}

export function setFlow(element, value, spec, lang = 'en') {
  if (!element) return;
  const fallback = fallbackFor(element);
  if (!isFiniteNumber(value)) {
    element.hidden = true;
    if (fallback) fallback.hidden = false;
    return;
  }
  const prefix = spec.prefix || '';
  const suffix = spec.suffix || '';
  const unchanged = !element.hidden && element.value === value && element._flowPrefix === prefix
    && element._flowSuffix === suffix && element.locales === lang;
  element.hidden = false;
  if (fallback) fallback.hidden = true;
  if (unchanged) return;
  element._flowPrefix = prefix;
  element._flowSuffix = suffix;
  element.locales = lang;
  element.format = spec.format;
  element.numberPrefix = prefix;
  element.numberSuffix = suffix;
  element.update(value);
}

export function setFlowLocales(root, lang) {
  root.querySelectorAll('number-flow').forEach(element => { element.locales = lang; });
}
