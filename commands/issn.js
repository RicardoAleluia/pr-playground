export const description = 'Validate an ISSN';

export function run(args) {
  const text = args.join('').replace(/[\s-]/g, '').toUpperCase();
  if (!/^\d{7}[\dX]$/.test(text)) throw new Error('expected 8 characters');
  const sum = [...text].reduce((total, char, index) => total + (char === 'X' ? 10 : Number(char)) * (8 - index), 0);
  return sum % 11 === 0 ? 'valid' : 'invalid';
}
