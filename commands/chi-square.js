export const description = 'Chi-square statistic of observed and expected lists';

export function run([left, right]) {
  const [seen, expected] = [left, right].map((list) => (list ?? '').split(',').map(Number));
  if (seen.length !== expected.length || !seen.every((value) => value >= 0) || !expected.every((value) => value > 0)) {
    throw new Error('expected two lists such as 48,52 50,50');
  }
  return String(Number(seen.reduce((total, value, index) => total + (value - expected[index]) ** 2 / expected[index], 0).toFixed(4)));
}
