export const description = 'Check whether repeated digit squares reach 1';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  let value = parse(input);
  while (value !== 1 && value !== 4) value = [...String(value)].reduce((total, digit) => total + digit ** 2, 0);
  return value === 1 ? 'yes' : 'no';
}
