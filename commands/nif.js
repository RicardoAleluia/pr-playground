export const description = 'Validate a Portuguese tax number (NIF)';

export function run(args) {
  const digits = args.join('').replace(/\s/g, '');
  if (!/^\d{9}$/.test(digits)) throw new Error('expected 9 digits');
  const sum = [...digits.slice(0, 8)].reduce((total, digit, index) => total + Number(digit) * (9 - index), 0);
  const check = 11 - (sum % 11);
  return Number(digits[8]) === (check > 9 ? 0 : check) ? 'valid' : 'invalid';
}
