export const description = 'Convert gibibytes to gigabytes';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 1.073741824).toFixed(4)));
}
