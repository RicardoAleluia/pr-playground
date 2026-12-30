export const description = 'Check whether a number equals the sum of its divisors';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const value = parse(input);
  let total = value > 1 ? 1 : 0;
  for (let divisor = 2; divisor * divisor <= value; divisor += 1) {
    if (value % divisor === 0) total += divisor * divisor === value ? divisor : divisor + value / divisor;
  }
  return total === value ? 'yes' : 'no';
}
