export const description = 'Convert hexadecimal to a whole number';

export function run([input]) {
  if (!/^(?:0x)?[0-9a-f]+$/i.test(input ?? '')) throw new Error('expected a hexadecimal number');
  return String(BigInt(`0x${input.replace(/^0x/i, '')}`));
}
