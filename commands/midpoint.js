export const description = 'Midpoint of two points such as 0,0 4,6';

export function run([from, to]) {
  const [a, b] = [from, to].map((point) => (point ?? '').split(',').map(Number));
  if (a.length < 2 || a.length !== b.length || ![...a, ...b].every(Number.isFinite)) throw new Error('expected points such as 0,0 4,6');
  return a.map((value, index) => (value + b[index]) / 2).join(',');
}
