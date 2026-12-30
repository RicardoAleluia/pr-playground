export const description = 'Write a number in balanced ternary with +, 0 and -';

export function run([input]) {
  let value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value)) throw new Error('expected a whole number');
  let output = '';
  while (value) {
    const digit = ((value % 3) + 3) % 3;
    output = '0+-'[digit] + output;
    value = (value - (digit === 2 ? -1 : digit)) / 3;
  }
  return output || '0';
}
