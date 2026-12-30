export const description = 'Distance between two points such as 0,0 3,4';

export function run([from, to]) {
  const [a, b] = [from, to].map((point) => (point ?? '').split(',').map(Number));
  if (a.length < 2 || a.length !== b.length || ![...a, ...b].every(Number.isFinite)) throw new Error('expected points such as 0,0 3,4');
  return String(Number(Math.hypot(...a.map((value, index) => value - b[index])).toFixed(4)));
}
