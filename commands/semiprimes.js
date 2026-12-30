export const description = 'List the products of two primes up to n';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const limit = parse(input);
  if (limit > 100_000) throw new Error('expected a number up to 100000');
  const factors = (start) => {
    let [value, count] = [start, 0];
    for (let divisor = 2; divisor * divisor <= value; divisor += 1) {
      while (value % divisor === 0) [value, count] = [value / divisor, count + 1];
    }
    return value > 1 ? count + 1 : count;
  };
  return Array.from({ length: limit }, (_, index) => index + 1).filter((value) => factors(value) === 2).join(' ') || 'none';
}
