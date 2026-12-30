export const description = 'Check whether points such as 0,0 1,1 2,2 are on one line';

export function run(args) {
  const points = args.map((arg) => arg.split(',').map(Number));
  if (points.length < 3 || !points.every((point) => point.length === 2 && point.every(Number.isFinite))) throw new Error('expected at least three points');
  const [x, y] = points[0];
  const other = points.find((point) => point[0] !== x || point[1] !== y) ?? points[0];
  return points.every((point) => Math.abs((other[0] - x) * (point[1] - y) - (other[1] - y) * (point[0] - x)) < 1e-9) ? 'yes' : 'no';
}
