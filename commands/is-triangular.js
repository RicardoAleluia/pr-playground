export const description = 'Check whether a number is triangular';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([input]) {
  return Number.isInteger(Math.sqrt(8 * parse(input) + 1)) ? 'yes' : 'no';
}
