export const description = 'Read text from binary bytes';

export function run(args) {
  const bits = args.join('').replace(/\s/g, '');
  if (!/^(?:[01]{8})+$/.test(bits)) throw new Error('expected groups of 8 binary digits');
  return Buffer.from(bits.match(/.{8}/g).map((byte) => Number.parseInt(byte, 2))).toString();
}
