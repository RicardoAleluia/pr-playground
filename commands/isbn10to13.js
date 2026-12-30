export const description = 'Convert an ISBN-10 to an ISBN-13';

export function run(args) {
  const text = args.join('').replace(/[\s-]/g, '');
  if (!/^\d{9}[\dX]$/i.test(text)) throw new Error('expected an ISBN-10');
  const digits = `978${text.slice(0, 9)}`;
  const sum = [...digits].reduce((total, digit, index) => total + Number(digit) * (index % 2 ? 3 : 1), 0);
  return digits + ((10 - (sum % 10)) % 10);
}
