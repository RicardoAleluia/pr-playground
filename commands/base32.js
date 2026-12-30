export const description = 'Encode text as Base32';

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

export function run(args) {
  const bits = [...Buffer.from(args.join(' '))].map((byte) => byte.toString(2).padStart(8, '0')).join('');
  const output = (bits.match(/.{1,5}/g) ?? []).map((part) => alphabet[Number.parseInt(part.padEnd(5, '0'), 2)]).join('');
  return output.padEnd(Math.ceil(output.length / 8) * 8, '=');
}
