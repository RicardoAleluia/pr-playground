export const description = 'First n Motzkin numbers';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const count = parse(input);
  const series = [1n, 1n];
  for (let n = 2n; series.length < count; n += 1n) {
    series.push(((2n * n + 1n) * series.at(-1) + (3n * n - 3n) * series.at(-2)) / (n + 2n));
  }
  return series.slice(0, count).join(' ');
}
