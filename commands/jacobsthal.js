export const description = 'First n Jacobsthal numbers';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const count = parse(input);
  const series = [0n, 1n];
  while (series.length < count) series.push(series.at(-1) + 2n * series.at(-2));
  return series.slice(0, count).join(' ');
}
