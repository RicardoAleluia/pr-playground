export const description = 'XOR two hexadecimal strings of the same length';

export function run([left, right]) {
  if (!/^(?:[0-9a-f]{2})+$/i.test(left ?? '') || !/^(?:[0-9a-f]{2})+$/i.test(right ?? '') || left.length !== right.length) {
    throw new Error('expected two hexadecimal strings of the same length');
  }
  const mask = Buffer.from(right, 'hex');
  return Buffer.from(left, 'hex').map((byte, index) => byte ^ mask[index]).toString('hex');
}
