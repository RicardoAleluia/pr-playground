export const description = 'Population covariance of two lists such as 1,2,3 2,4,6';

export function run([left, right]) {
  const [xs, ys] = [left, right].map((list) => (list ?? '').split(',').map(Number));
  if (!left || !right || xs.length !== ys.length || ![...xs, ...ys].every(Number.isFinite)) throw new Error('expected two lists of the same length');
  const mean = (values) => values.reduce((total, value) => total + value, 0) / values.length;
  const [mx, my] = [mean(xs), mean(ys)];
  return String(Number(mean(xs.map((x, index) => (x - mx) * (ys[index] - my))).toFixed(4)));
}
