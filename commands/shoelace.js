export const description = 'Area of a polygon from points such as 0,0 4,0 4,3';

export function run(args) {
  const points = args.map((arg) => arg.split(',').map(Number));
  if (points.length < 3 || !points.every((point) => point.length === 2 && point.every(Number.isFinite))) {
    throw new Error('expected at least three points such as 0,0 4,0 4,3');
  }
  const total = points.reduce((sum, [x, y], index) => {
    const [nextX, nextY] = points[(index + 1) % points.length];
    return sum + x * nextY - nextX * y;
  }, 0);
  return String(Math.abs(total) / 2);
}
