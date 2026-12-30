export const description = 'Cross product of two 3D vectors such as 1,0,0 0,1,0';

export function run([left, right]) {
  const [a, b] = [left, right].map((vector) => (vector ?? '').split(',').map(Number));
  if (a.length !== 3 || b.length !== 3 || ![...a, ...b].every(Number.isFinite)) throw new Error('expected two 3D vectors');
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]].join(',');
}
