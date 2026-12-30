export const description = 'List the primes up to n';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const limit = parse(input);
  const composite = new Set();
  const primes = [];
  for (let value = 2; value <= limit; value += 1) {
    if (composite.has(value)) continue;
    primes.push(value);
    for (let multiple = value * value; multiple <= limit; multiple += value) composite.add(multiple);
  }
  return primes.join(' ');
}
