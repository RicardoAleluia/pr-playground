export const description = 'Convert a point such as 3,4 to radius and angle';

export function run([input]) {
  const [x, y, ...rest] = (input ?? '').split(',').map(Number);
  if (rest.length || !Number.isFinite(x) || !Number.isFinite(y)) throw new Error('expected a point such as 3,4');
  return `${Number(Math.hypot(x, y).toFixed(4))} ${Number(((Math.atan2(y, x) * 180) / Math.PI).toFixed(4))}°`;
}
