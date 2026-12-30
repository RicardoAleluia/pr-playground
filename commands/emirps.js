export const description = 'List the primes up to n that reverse to another prime';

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
  if (limit > 100_000) throw new Error('expected a number up to 100000');
  return Array.from({ length: limit }, (_, index) => index + 1).filter((value) => {
    const reversed = Number([...String(value)].reverse().join(''));
    return reversed !== value && isPrime(value) && isPrime(reversed);
  }).join(' ') || 'none';
}
