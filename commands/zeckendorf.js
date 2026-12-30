export const description = 'Write a number as a sum of Fibonacci numbers';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  let rest = parse(input);
  const series = [1, 2];
  while (series.at(-1) <= rest) series.push(series.at(-1) + series.at(-2));
  const parts = [];
  for (const value of series.reverse()) {
    if (value > rest) continue;
    parts.push(value);
    rest -= value;
  }
  return parts.join(' + ');
}
