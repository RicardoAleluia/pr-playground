export const description = 'Convex hull of points such as 0,0 2,0 1,1 2,2 0,2';

export function run(args) {
  const points = args.map((arg) => arg.split(',').map(Number));
  if (points.length < 3 || !points.every((point) => point.length === 2 && point.every(Number.isFinite))) throw new Error('expected at least three points');
  points.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list) => {
    const chain = [];
    for (const point of list) {
      while (chain.length > 1) {
        const [[ax, ay], [bx, by]] = chain.slice(-2);
        if ((bx - ax) * (point[1] - ay) - (by - ay) * (point[0] - ax) > 0) break;
        chain.pop();
      }
      chain.push(point);
    }
    return chain.slice(0, -1);
  };
  return [...half(points), ...half(points.toReversed())].map((point) => point.join(',')).join(' ');
}
