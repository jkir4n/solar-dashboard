// One inline line-icon set (24px viewBox, 1.5 stroke). No emoji and no runtime dependency.
const PATHS = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4 7 7 0 0 0 20 14.5Z"/>',
  sunrise: '<path d="M12 3v3M6.2 6.2l2 2M17.8 6.2l-2 2M3 17h18M7 17a5 5 0 0 1 10 0M2 21h20"/>',
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/>',
  layers: '<path d="m12 3-9 5 9 5 9-5-9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/>',
  battery: '<rect x="2.5" y="7" width="16" height="10" rx="2"/><path d="M21 10v4M6 10v4M10 10v4"/>',
  cells: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>',
  sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
  cloud: '<path d="M7 18h10a4 4 0 0 0 .8-7.9A6 6 0 0 0 6.3 9.3 4.5 4.5 0 0 0 7 18Z"/>',
  'cloud-sun': '<path d="M12 4V2M5.6 5.6 4.2 4.2M18.4 5.6l1.4-1.4"/><circle cx="12" cy="8" r="3"/><path d="M8 20h9a3.5 3.5 0 0 0 .7-6.9A5 5 0 0 0 8.1 12 3.5 3.5 0 0 0 8 20Z"/>',
  'cloud-rain': '<path d="M7 17h10a4 4 0 0 0 .8-7.9A6 6 0 0 0 6.3 8.3 4.5 4.5 0 0 0 7 17Z"/><path d="M8 19.5v1.5M12 19.5v1.5M16 19.5v1.5"/>',
  'cloud-snow': '<path d="M7 17h10a4 4 0 0 0 .8-7.9A6 6 0 0 0 6.3 8.3 4.5 4.5 0 0 0 7 17Z"/><path d="M8 20h.01M12 20h.01M16 20h.01M10 22h.01M14 22h.01"/>',
  'cloud-lightning': '<path d="M7 16h10a4 4 0 0 0 .8-7.9A6 6 0 0 0 6.3 7.3 4.5 4.5 0 0 0 7 16Z"/><path d="m12.5 16-2 3.5h3l-1 3 4-4.5h-3l1-2Z"/>',
  fog: '<path d="M4 8h12a3 3 0 1 0-2.5-4.5"/><path d="M4 12h16"/><path d="M4 16h12M8 20h12"/>',
  wind: '<path d="M3 8h11a3 3 0 1 0-3-3"/><path d="M3 12h16a3 3 0 1 1-3 3"/><path d="M3 16h8a2.5 2.5 0 1 1-2.5 2.5"/>',
  alert: '<path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 9v5M12 17.5h.01"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'chevron-up': '<path d="m6 15 6-6 6 6"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  'arrow-up-right': '<path d="M7 17 17 7M8 7h9v9"/>',
  'arrow-up': '<path d="M12 19V5M6 11l6-6 6 6"/>',
  'arrow-down': '<path d="M12 5v14M6 13l6 6 6-6"/>',
  'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  check: '<path d="M5 12l5 5L20 7"/>',
};

export const WEATHER_ICONS = {
  'clear-night': 'moon',
  cloudy: 'cloud',
  exceptional: 'alert',
  fog: 'fog',
  hail: 'cloud-snow',
  lightning: 'cloud-lightning',
  'lightning-rainy': 'cloud-lightning',
  partlycloudy: 'cloud-sun',
  pouring: 'cloud-rain',
  rainy: 'cloud-rain',
  snowy: 'cloud-snow',
  'snowy-rainy': 'cloud-snow',
  sunny: 'sun',
  windy: 'wind',
  'windy-variant': 'wind',
};

export function icon(name, { size = 18, className = '' } = {}) {
  const body = PATHS[name] || PATHS.alert;
  return `<svg class="icon${className ? ` ${className}` : ''}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}

export function weatherIcon(condition, options) {
  return icon(WEATHER_ICONS[condition] || 'cloud', options);
}
