export const description = 'Product of the distinct primes that divide a number';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  let rest = parse(input);
  let result = 1;
  for (let divisor = 2; divisor * divisor <= rest; divisor += 1) {
    if (rest % divisor) continue;
    result *= divisor;
    while (rest % divisor === 0) rest /= divisor;
  }
  return String(result * rest);
}
