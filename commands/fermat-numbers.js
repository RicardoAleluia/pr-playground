export const description = 'First n Fermat numbers, up to 10';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const count = parse(input);
  if (count > 10) throw new Error('expected a number up to 10');
  return Array.from({ length: count }, (_, index) => 2n ** 2n ** BigInt(index) + 1n).join(' ');
}
