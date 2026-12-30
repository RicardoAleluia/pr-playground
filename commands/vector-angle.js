export const description = 'Angle in degrees between two vectors such as 1,0 0,1';

export function run([left, right]) {
  const [a, b] = [left, right].map((vector) => (vector ?? '').split(',').map(Number));
  const size = Math.hypot(...a) * Math.hypot(...b);
  if (a.length !== b.length || !(size > 0)) throw new Error('expected two vectors of the same length, not zero');
  const cosine = a.reduce((total, value, index) => total + value * b[index], 0) / size;
  return String(Number(((Math.acos(Math.max(-1, Math.min(1, cosine))) * 180) / Math.PI).toFixed(4)));
}
