export const description = 'Convert metres per second to miles per hour';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 2.2369362921).toFixed(4)));
}
