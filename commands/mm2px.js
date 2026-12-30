export const description = 'Convert millimetres to pixels: mm2px <mm> [dpi]';

export function run([length, dpi = '96']) {
  const [value, density] = [Number(length), Number(dpi)];
  if (!length?.trim() || !Number.isFinite(value) || !(density > 0)) throw new Error('expected <mm> [dpi]');
  return String(Number(((value / 25.4) * density).toFixed(2)));
}
