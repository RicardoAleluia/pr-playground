export const description = 'Tangent of an angle in degrees';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  if (Math.abs(value % 180) === 90) throw new Error('tangent is undefined at this angle');
  return String(Number(Math.tan((value * Math.PI) / 180).toFixed(4)));
}
