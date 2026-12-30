export const description = 'Angle in degrees with a given tangent';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number(((Math.atan(value) * 180) / Math.PI).toFixed(4)));
}
