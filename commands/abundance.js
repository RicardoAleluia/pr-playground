export const description = 'Tell whether a number is deficient, perfect or abundant';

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
  if (total === value) return 'perfect';
  return total > value ? 'abundant' : 'deficient';
}
