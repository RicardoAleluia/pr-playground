export const description = 'List the Harshad numbers up to n, at most 100000';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const limit = parse(input);
  if (limit > 100_000) throw new Error('expected a number up to 100000');
  return Array.from({ length: limit }, (_, index) => index + 1)
    .filter((value) => value % [...String(value)].reduce((total, digit) => total + Number(digit), 0) === 0)
    .join(' ');
}
