export const description = 'Check whether a circle contains a point: in-circle <centre> <radius> <point>';

export function run([center, size, point]) {
  const [[x, y], [px, py]] = [center, point].map((text) => (text ?? '').split(',').map(Number));
  const radius = Number(size);
  if (![x, y, px, py].every(Number.isFinite) || !(radius > 0)) throw new Error('expected <centre such as 0,0> <radius> <point>');
  return Math.hypot(px - x, py - y) <= radius ? 'yes' : 'no';
}
