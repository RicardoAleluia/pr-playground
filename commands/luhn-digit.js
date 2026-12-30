export const description = 'Digit that completes a number under the Luhn checksum';

export function run(args) {
  const digits = args.join('').replace(/[\s-]/g, '');
  if (!/^\d+$/.test(digits)) throw new Error('expected digits');
  const sum = [...digits].reverse().reduce((total, digit, index) => {
    const value = Number(digit) * (index % 2 ? 1 : 2);
    return total + (value > 9 ? value - 9 : value);
  }, 0);
  return String((10 - (sum % 10)) % 10);
}
