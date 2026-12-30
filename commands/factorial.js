export const description = 'Factorial of a number';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  let result = 1n;
  for (let step = BigInt(parse(input)); step > 1n; step -= 1n) result *= step;
  return String(result);
}
