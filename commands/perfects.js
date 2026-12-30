export const description = 'List the perfect numbers up to n, at most 100000';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const limit = parse(input);
  if (limit > 100_000) throw new Error('expected a number up to 100000');
  const sums = new Uint32Array(limit + 1);
  for (let divisor = 1; divisor <= limit / 2; divisor += 1) {
    for (let value = divisor * 2; value <= limit; value += divisor) sums[value] += divisor;
  }
  return [...sums.keys()].filter((value) => value > 0 && sums[value] === value).join(' ') || 'none';
}
