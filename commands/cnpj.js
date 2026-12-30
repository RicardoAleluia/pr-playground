export const description = 'Validate a numeric Brazilian CNPJ number';

export function run(args) {
  const digits = [...args.join('').replace(/[\s./-]/g, '')].map(Number);
  if (digits.length !== 14 || digits.some(Number.isNaN)) throw new Error('expected 14 digits');
  const check = (length) => {
    const sum = digits.slice(0, length).reduce((total, digit, index) => total + digit * (((length - 1 - index) % 8) + 2), 0);
    return sum % 11 < 2 ? 0 : 11 - (sum % 11);
  };
  return check(12) === digits[12] && check(13) === digits[13] ? 'valid' : 'invalid';
}
