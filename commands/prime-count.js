export const description = 'Count the primes up to n, at most 10000000';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const limit = parse(input);
  if (limit > 10_000_000) throw new Error('expected a number up to 10000000');
  const composite = new Uint8Array(limit + 1);
  let count = 0;
  for (let value = 2; value <= limit; value += 1) {
    if (composite[value]) continue;
    count += 1;
    for (let multiple = value * value; multiple <= limit; multiple += value) composite[multiple] = 1;
  }
  return String(count);
}
