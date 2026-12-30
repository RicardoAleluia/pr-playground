export const description = 'Convert a whole number to octal';

export function run([input]) {
  if (!/^\d+$/.test(input ?? '')) throw new Error('expected a whole number');
  return BigInt(input).toString(8);
}
