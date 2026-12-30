export const description = 'Validate a phone IMEI number';

export function run(args) {
  const digits = args.join('').replace(/[\s-]/g, '');
  if (!/^\d{15}$/.test(digits)) throw new Error('expected 15 digits');
  const sum = [...digits].reduce((total, digit, index) => {
    const value = Number(digit) * (index % 2 ? 2 : 1);
    return total + (value > 9 ? value - 9 : value);
  }, 0);
  return sum % 10 === 0 ? 'valid' : 'invalid';
}
