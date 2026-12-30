export const description = 'Validate an ISBN-13';

export function run(args) {
  const digits = args.join('').replace(/[\s-]/g, '');
  if (!/^\d{13}$/.test(digits)) throw new Error('expected 13 digits');
  const sum = [...digits].reduce((total, digit, index) => total + Number(digit) * (index % 2 ? 3 : 1), 0);
  return sum % 10 === 0 ? 'valid' : 'invalid';
}
