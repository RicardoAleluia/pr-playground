export const description = 'Root mean square error of two lists such as 1,2,3 1,2,5';

export function run([left, right]) {
  const [a, b] = [left, right].map((list) => (list ?? '').split(',').map(Number));
  if (!left || !right || a.length !== b.length || ![...a, ...b].every(Number.isFinite)) throw new Error('expected two lists of the same length');
  return String(Number(Math.sqrt(a.reduce((total, value, index) => total + (value - b[index]) ** 2, 0) / a.length).toFixed(4)));
}
