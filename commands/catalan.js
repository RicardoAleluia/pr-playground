export const description = 'First n Catalan numbers';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const count = parse(input);
  const series = [1n];
  for (let n = 1n; series.length < count; n += 1n) series.push((series.at(-1) * 2n * (2n * n - 1n)) / (n + 1n));
  return series.join(' ');
}
