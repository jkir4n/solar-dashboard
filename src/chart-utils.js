// Choose an x-axis label stride that keeps labels at least `minSpacing` px apart.
export function pickLabelStep(count, width, minSpacing = 56) {
  if (!(count > 1)) return 1;
  const maxLabels = Math.max(1, Math.floor(width / minSpacing));
  return Math.max(1, Math.ceil((count - 1) / maxLabels));
}
