export const description = 'Write an even number as the sum of two primes';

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
  const value = parse(input);
  if (value < 4 || value % 2) throw new Error('expected an even number from 4');
  let first = 2;
  while (!isPrime(first) || !isPrime(value - first)) first += 1;
  return `${first} + ${value - first}`;
}
