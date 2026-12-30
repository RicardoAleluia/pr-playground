export const description = 'Convert inches of mercury to hectopascals';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 33.86389).toFixed(4)));
}
