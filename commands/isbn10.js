export const description = 'Validate an ISBN-10';

export function run(args) {
  const text = args.join('').replace(/[\s-]/g, '').toUpperCase();
  if (!/^\d{9}[\dX]$/.test(text)) throw new Error('expected 10 characters');
  const sum = [...text].reduce((total, char, index) => total + (char === 'X' ? 10 : Number(char)) * (10 - index), 0);
  return sum % 11 === 0 ? 'valid' : 'invalid';
}
