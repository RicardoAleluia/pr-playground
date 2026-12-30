export const description = 'First n Leonardo numbers';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const count = parse(input);
  const series = [1n, 1n];
  while (series.length < count) series.push(series.at(-1) + series.at(-2) + 1n);
  return series.slice(0, count).join(' ');
}
