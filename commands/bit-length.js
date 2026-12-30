export const description = 'Bits needed to write a number';

export function run([input]) {
  if (!/^\d+$/.test(input ?? '')) throw new Error('expected a whole number');
  return String(BigInt(input) ? BigInt(input).toString(2).length : 0);
}
