export const description = 'Spearman rank correlation of two lists without ties';

export function run([left, right]) {
  const [xs, ys] = [left, right].map((list) => (list ?? '').split(',').map(Number));
  const distinct = (values) => new Set(values).size === values.length;
  if (xs.length !== ys.length || xs.length < 2 || ![...xs, ...ys].every(Number.isFinite) || !distinct(xs) || !distinct(ys)) {
    throw new Error('expected two lists of the same length, without ties');
  }
  const rank = (values) => values.map((value) => values.filter((other) => other < value).length);
  const [a, b] = [rank(xs), rank(ys)];
  const total = a.reduce((sum, value, index) => sum + (value - b[index]) ** 2, 0);
  return String(Number((1 - (6 * total) / (xs.length * (xs.length ** 2 - 1))).toFixed(4)));
}
