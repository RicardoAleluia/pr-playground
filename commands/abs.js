export const description = 'Absolute value of a number';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((Math.abs(value)).toFixed(4)));
}
