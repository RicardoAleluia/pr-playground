export const description = 'Where two lines cross, each given by two points';

export function run(args) {
  const points = args.map((arg) => arg.split(',').map(Number));
  if (points.length !== 4 || !points.every((point) => point.length === 2 && point.every(Number.isFinite))) throw new Error('expected four points such as 0,0 2,2 0,2 2,0');
  const [[x1, y1], [x2, y2], [x3, y3], [x4, y4]] = points;
  const slope = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
  if (!slope) return 'parallel';
  const [a, b] = [x1 * y2 - y1 * x2, x3 * y4 - y3 * x4];
  return [(a * (x3 - x4) - (x1 - x2) * b) / slope, (a * (y3 - y4) - (y1 - y2) * b) / slope].map((value) => Number(value.toFixed(4)) + 0).join(',');
}
