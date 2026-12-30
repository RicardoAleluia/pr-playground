export const description = 'Encode text as Base58';

const alphabet = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';

export function run(args) {
  const bytes = Buffer.from(args.join(' '));
  if (!bytes.length) return '';
  let value = BigInt(`0x${bytes.toString('hex')}`);
  let output = '';
  while (value) {
    output = alphabet[Number(value % 58n)] + output;
    value /= 58n;
  }
  const zeros = bytes.findIndex((byte) => byte !== 0);
  return '1'.repeat(zeros === -1 ? bytes.length : zeros) + output;
}
