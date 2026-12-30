export const description = 'Sine of an angle in degrees';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((Math.sin((value * Math.PI) / 180)).toFixed(4)));
}
