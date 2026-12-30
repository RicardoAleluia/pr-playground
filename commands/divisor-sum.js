export const description = 'Add all the divisors of a number';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const value = parse(input);
  let total = 0;
  for (let divisor = 1; divisor * divisor <= value; divisor += 1) {
    if (value % divisor === 0) total += divisor * divisor === value ? divisor : divisor + value / divisor;
  }
  return String(total);
}
