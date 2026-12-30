export const description = 'First n square pyramidal numbers';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  return Array.from({ length: parse(input) }, (_, index) => ((index + 1) * (index + 2) * (2 * index + 3)) / 6).join(' ');
}
