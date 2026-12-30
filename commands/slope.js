export const description = 'Slope of the line through two points such as 0,0 2,4';

export function run([from, to]) {
  const [a, b] = [from, to].map((point) => (point ?? '').split(',').map(Number));
  if (a.length !== 2 || b.length !== 2 || ![...a, ...b].every(Number.isFinite)) throw new Error('expected points such as 0,0 2,4');
  if (a[0] === b[0]) return 'vertical';
  return String(Number(((b[1] - a[1]) / (b[0] - a[0])).toFixed(4)));
}
