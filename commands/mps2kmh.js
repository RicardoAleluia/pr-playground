export const description = 'Convert metres per second to km/h';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 3.6).toFixed(4)));
}
