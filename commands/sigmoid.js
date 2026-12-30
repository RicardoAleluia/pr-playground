export const description = 'Squash a number into the range 0 to 1';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((1 / (1 + Math.exp(-value))).toFixed(4)));
}
