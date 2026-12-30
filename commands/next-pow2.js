export const description = 'Smallest power of two that is not below a number';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const value = parse(input);
  let power = 1;
  while (power < value) power *= 2;
  return String(power);
}
