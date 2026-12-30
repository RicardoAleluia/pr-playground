export const description = 'Manhattan distance between two points such as 0,0 3,4';

export function run([from, to]) {
  const [a, b] = [from, to].map((point) => (point ?? '').split(',').map(Number));
  if (a.length < 2 || a.length !== b.length || ![...a, ...b].every(Number.isFinite)) throw new Error('expected points such as 0,0 3,4');
  return String(a.reduce((total, value, index) => total + Math.abs(value - b[index]), 0));
}
