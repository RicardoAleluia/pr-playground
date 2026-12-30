export const description = 'Pearson correlation of two lists such as 1,2,3 2,4,6';

export function run([left, right]) {
  const [xs, ys] = [left, right].map((list) => (list ?? '').split(',').map(Number));
  if (xs.length !== ys.length || xs.length < 2 || ![...xs, ...ys].every(Number.isFinite)) {
    throw new Error('expected two lists of the same length');
  }
  const mean = (values) => values.reduce((total, value) => total + value, 0) / values.length;
  const [mx, my] = [mean(xs), mean(ys)];
  const spread = Math.sqrt(xs.reduce((t, x) => t + (x - mx) ** 2, 0) * ys.reduce((t, y) => t + (y - my) ** 2, 0));
  if (!spread) throw new Error('a list has no variation');
  return String(Number((xs.reduce((total, x, index) => total + (x - mx) * (ys[index] - my), 0) / spread).toFixed(4)));
}
