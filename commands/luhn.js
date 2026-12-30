export const description = 'Validate a number with the Luhn checksum';

export function run(args) {
  const digits = args.join('').replace(/[\s-]/g, '');
  if (!/^\d+$/.test(digits)) throw new Error('expected digits');
  const sum = [...digits].reverse().reduce((total, digit, index) => {
    const value = Number(digit) * (index % 2 ? 2 : 1);
    return total + (value > 9 ? value - 9 : value);
  }, 0);
  return sum % 10 === 0 ? 'valid' : 'invalid';
}
