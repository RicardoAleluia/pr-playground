export const description = 'Multiply all the primes up to n';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const limit = parse(input);
  if (limit > 10_000) throw new Error('expected a number up to 10000');
  let result = 1n;
  for (let value = 2; value <= limit; value += 1) {
    let prime = true;
    for (let divisor = 2; divisor * divisor <= value && prime; divisor += 1) prime = value % divisor !== 0;
    if (prime) result *= BigInt(value);
  }
  return String(result);
}
