export const description = 'First n centred hexagonal numbers';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  return Array.from({ length: parse(input) }, (_, index) => 3 * index * (index + 1) + 1).join(' ');
}
