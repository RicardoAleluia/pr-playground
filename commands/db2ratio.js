export const description = 'Convert decibels to a power ratio';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((10 ** (value / 10)).toFixed(4)));
}
