export const description = 'Convert km/h to miles per hour';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value / 1.609344).toFixed(4)));
}
