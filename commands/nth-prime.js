export const description = 'Print the nth prime, up to 10000';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const count = parse(input);
  if (count > 10_000) throw new Error('expected a position up to 10000');
  const primes = [2];
  for (let value = 3; primes.length < count; value += 2) {
    let prime = true;
    for (const divisor of primes) {
      if (divisor * divisor > value) break;
      if (value % divisor === 0) {
        prime = false;
        break;
      }
    }
    if (prime) primes.push(value);
  }
  return String(primes[count - 1]);
}
