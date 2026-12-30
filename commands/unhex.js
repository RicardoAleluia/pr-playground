export const description = 'Decode hexadecimal text';

export function run([input]) {
  if (!/^([0-9a-f]{2})+$/i.test(input ?? '')) throw new Error('expected pairs of hex digits');
  return Buffer.from(input, 'hex').toString('utf8');
}
