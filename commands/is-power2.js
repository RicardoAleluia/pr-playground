export const description = 'Check whether a number is a power of two';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  return Number.isInteger(Math.log2(parse(input))) ? 'yes' : 'no';
}
