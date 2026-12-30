export const description = 'Angle in degrees with a given sine';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !(Math.abs(value) <= 1)) throw new Error('expected a number from -1 to 1');
  return String(Number(((Math.asin(value) * 180) / Math.PI).toFixed(4)));
}
