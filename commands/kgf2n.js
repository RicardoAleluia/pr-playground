export const description = 'Convert kilogram-force to newtons';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 9.80665).toFixed(4)));
}
