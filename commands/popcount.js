export const description = 'Count the 1 bits of a number';

export function run([input]) {
  if (!/^\d+$/.test(input ?? '')) throw new Error('expected a whole number');
  return String(BigInt(input).toString(2).replaceAll('0', '').length);
}
