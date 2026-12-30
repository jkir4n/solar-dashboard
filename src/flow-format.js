// Formatting specs for <number-flow> live numeric readouts.
const SPECS = {
  kw2: { format: { minimumFractionDigits: 2, maximumFractionDigits: 2 }, prefix: '', suffix: ' kW' },
  pct0: { format: { maximumFractionDigits: 0 }, prefix: '', suffix: '%' },
  pct1: { format: { minimumFractionDigits: 1, maximumFractionDigits: 1 }, prefix: '', suffix: '%' },
  w0: { format: { maximumFractionDigits: 0 }, prefix: '', suffix: ' W' },
  v1: { format: { minimumFractionDigits: 1, maximumFractionDigits: 1 }, prefix: '', suffix: ' V' },
  v2: { format: { minimumFractionDigits: 2, maximumFractionDigits: 2 }, prefix: '', suffix: ' V' },
  v3: { format: { minimumFractionDigits: 3, maximumFractionDigits: 3 }, prefix: '', suffix: ' V' },
  a2: { format: { minimumFractionDigits: 2, maximumFractionDigits: 2 }, prefix: '', suffix: ' A' },
  ah0: { format: { maximumFractionDigits: 0 }, prefix: '', suffix: ' Ah' },
  ah2: { format: { minimumFractionDigits: 2, maximumFractionDigits: 2 }, prefix: '', suffix: ' Ah' },
  kwh1: { format: { minimumFractionDigits: 1, maximumFractionDigits: 1 }, prefix: '', suffix: ' kWh' },
  kwh2: { format: { minimumFractionDigits: 2, maximumFractionDigits: 2 }, prefix: '', suffix: ' kWh' },
  temp1: { format: { minimumFractionDigits: 1, maximumFractionDigits: 1 }, prefix: '', suffix: '\u00B0C' },
  money0: { format: { maximumFractionDigits: 0 }, prefix: '', suffix: '' },
  count0: { format: { maximumFractionDigits: 0 }, prefix: '', suffix: '' },
};

export function flowSpec(kind, overrides = {}) {
  const base = SPECS[kind];
  if (!base) throw new Error(`Unknown number format: ${kind}`);
  const hasOverrides = Object.keys(overrides).length > 0;
  if (!hasOverrides) return base;
  return {
    format: { ...base.format },
    prefix: overrides.prefix ?? base.prefix,
    suffix: overrides.suffix ?? base.suffix,
  };
}

export function isFiniteNumber(value) {
  return typeof value === 'number' && Number.isFinite(value);
}
