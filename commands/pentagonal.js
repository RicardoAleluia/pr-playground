export const description = 'First n pentagonal numbers';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  return Array.from({ length: parse(input) }, (_, index) => ((index + 1) * (3 * index + 2)) / 2).join(' ');
}
