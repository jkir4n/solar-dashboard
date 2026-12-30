// Pure HUD selection rules. Overview and sky are camera actions, not inspector zones.
export function resolveSelection(zone) {
  if (!zone || zone === 'overview' || zone === 'sky') return null;
  return zone;
}
