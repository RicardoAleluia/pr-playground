export const description = 'Convert knots to km/h';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 1.852).toFixed(4)));
}
