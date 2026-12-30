export const description = 'Add the digits of a number';

export function run([input]) {
  if (!/^\d+$/.test(input ?? '')) throw new Error('expected a whole number');
  return String([...input].reduce((total, digit) => total + Number(digit), 0));
}
