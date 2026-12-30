export const description = 'Validate a UPC-A barcode';

export function run(args) {
  const digits = args.join('').replace(/[\s-]/g, '');
  if (!/^\d{12}$/.test(digits)) throw new Error('expected 12 digits');
  const sum = [...digits].reduce((total, digit, index) => total + Number(digit) * (index % 2 ? 1 : 3), 0);
  return sum % 10 === 0 ? 'valid' : 'invalid';
}
