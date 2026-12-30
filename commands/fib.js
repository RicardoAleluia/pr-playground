export const description = 'First n Fibonacci numbers';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const series = [0n, 1n];
  const count = parse(input);
  while (series.length < count) series.push(series.at(-1) + series.at(-2));
  return series.slice(0, count).join(' ');
}
