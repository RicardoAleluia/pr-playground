export const description = 'Cosine similarity of two vectors such as 1,2 2,4';

export function run([left, right]) {
  const [a, b] = [left, right].map((vector) => (vector ?? '').split(',').map(Number));
  const size = Math.hypot(...a) * Math.hypot(...b);
  if (a.length !== b.length || !(size > 0)) throw new Error('expected two vectors of the same length, not zero');
  return String(Number((a.reduce((total, value, index) => total + value * b[index], 0) / size).toFixed(4)));
}
