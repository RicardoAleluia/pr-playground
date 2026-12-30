export const description = 'Add digits again and again until one is left';

export function run([input]) {
  if (!/^\d+$/.test(input ?? '')) throw new Error('expected a whole number');
  let digits = input;
  while (digits.length > 1) digits = String([...digits].reduce((total, digit) => total + Number(digit), 0));
  return digits;
}
