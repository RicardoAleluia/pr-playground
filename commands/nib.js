export const description = 'Validate a Portuguese bank account number (NIB)';

export function run(args) {
  const digits = args.join('').replace(/[\s.-]/g, '');
  if (!/^\d{21}$/.test(digits)) throw new Error('expected 21 digits');
  return BigInt(digits) % 97n === 1n ? 'valid' : 'invalid';
}
