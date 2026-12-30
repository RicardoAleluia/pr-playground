export const description = 'First n digits of the Thue-Morse sequence';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const ones = (value) => value.toString(2).replaceAll('0', '').length;
  return Array.from({ length: parse(input) }, (_, index) => ones(index) % 2).join('');
}
