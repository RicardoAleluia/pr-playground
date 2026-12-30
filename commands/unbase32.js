export const description = 'Decode Base32 text';

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

export function run([input]) {
  const text = (input ?? '').toUpperCase().replace(/=+$/, '');
  if (!/^[A-Z2-7]+$/.test(text)) throw new Error('expected Base32 text');
  const bits = [...text].map((char) => alphabet.indexOf(char).toString(2).padStart(5, '0')).join('');
  return Buffer.from((bits.match(/.{8}/g) ?? []).map((byte) => Number.parseInt(byte, 2))).toString();
}
