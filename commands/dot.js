export const description = 'Dot product of two vectors such as 1,2,3 4,5,6';

export function run([left, right]) {
  const [a, b] = [left, right].map((vector) => (vector ?? '').split(',').map(Number));
  if (!left || !right || a.length !== b.length || ![...a, ...b].every(Number.isFinite)) {
    throw new Error('expected two vectors of the same length');
  }
  return String(a.reduce((total, value, index) => total + value * b[index], 0));
}
