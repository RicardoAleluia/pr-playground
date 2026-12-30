export const description = 'Distance from a point to a line: point-line <point> <a> <b>';

export function run(args) {
  const points = args.map((arg) => arg.split(',').map(Number));
  if (points.length !== 3 || !points.every((point) => point.length === 2 && point.every(Number.isFinite))) throw new Error('expected three points such as 0,5 0,0 1,0');
  const [[x, y], [x1, y1], [x2, y2]] = points;
  const length = Math.hypot(x2 - x1, y2 - y1);
  if (!length) throw new Error('the line needs two different points');
  return String(Number((Math.abs((x2 - x1) * (y1 - y) - (x1 - x) * (y2 - y1)) / length).toFixed(4)));
}
