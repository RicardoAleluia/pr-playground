export const description = 'Check whether a number is a perfect square';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([input]) {
  return Number.isInteger(Math.sqrt(parse(input))) ? 'yes' : 'no';
}
