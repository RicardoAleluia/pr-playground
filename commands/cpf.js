export const description = 'Validate a Brazilian CPF number';

export function run(args) {
  const digits = [...args.join('').replace(/[\s.-]/g, '')].map(Number);
  if (digits.length !== 11 || digits.some(Number.isNaN)) throw new Error('expected 11 digits');
  if (new Set(digits).size === 1) return 'invalid';
  const check = (length) => {
    const sum = digits.slice(0, length).reduce((total, digit, index) => total + digit * (length + 1 - index), 0);
    return ((sum * 10) % 11) % 10;
  };
  return check(9) === digits[9] && check(10) === digits[10] ? 'valid' : 'invalid';
}
