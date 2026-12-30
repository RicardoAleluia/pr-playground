export const description = 'List the twin primes up to n';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

const isPrime = (value) => {
  for (let divisor = 2; divisor * divisor <= value; divisor += 1) if (value % divisor === 0) return false;
  return value > 1;
};

export function run([input]) {
  const limit = parse(input);
  const pairs = [];
  for (let value = 3; value + 2 <= limit; value += 2) {
    if (isPrime(value) && isPrime(value + 2)) pairs.push(`(${value}, ${value + 2})`);
  }
  return pairs.join(' ') || 'none';
}
