export const description = 'Average position of points such as 0,0 4,0 2,6';

export function run(args) {
  const points = args.map((arg) => arg.split(',').map(Number));
  if (!points.length || !points.every((point) => point.length === points[0].length && point.every(Number.isFinite))) throw new Error('expected points such as 0,0 4,0 2,6');
  return points[0].map((_, axis) => Number((points.reduce((total, point) => total + point[axis], 0) / points.length).toFixed(4))).join(',');
}
