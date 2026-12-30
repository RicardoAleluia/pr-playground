export const description = 'Best-fit line of two lists such as 1,2,3 3,5,7';

const round = (value) => String(Number(value.toFixed(4)));

export function run([left, right]) {
  const [xs, ys] = [left, right].map((list) => (list ?? '').split(',').map(Number));
  if (xs.length !== ys.length || xs.length < 2 || ![...xs, ...ys].every(Number.isFinite)) {
    throw new Error('expected two lists of the same length');
  }
  const mean = (values) => values.reduce((total, value) => total + value, 0) / values.length;
  const [mx, my] = [mean(xs), mean(ys)];
  const spread = xs.reduce((total, x) => total + (x - mx) ** 2, 0);
  if (!spread) throw new Error('the x values are all equal');
  const slope = xs.reduce((total, x, index) => total + (x - mx) * (ys[index] - my), 0) / spread;
  const start = my - slope * mx;
  return `y = ${round(slope)}x ${start < 0 ? '-' : '+'} ${round(Math.abs(start))}`;
}
