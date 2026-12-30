export const description = 'Check whether a number is divisible by its digit sum';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const value = parse(input);
  return value % [...String(value)].reduce((total, digit) => total + Number(digit), 0) === 0 ? 'yes' : 'no';
}
