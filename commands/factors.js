export const description = 'Prime factors of a number';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  let value = parse(input);
  const factors = [];
  for (let divisor = 2; divisor * divisor <= value; divisor += 1) {
    while (value % divisor === 0) {
      factors.push(divisor);
      value /= divisor;
    }
  }
  if (value > 1) factors.push(value);
  return factors.join(' ');
}
