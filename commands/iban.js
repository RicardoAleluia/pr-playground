export const description = 'Validate an IBAN';

export function run(args) {
  const text = args.join('').replace(/\s/g, '').toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z\d]{11,30}$/.test(text)) throw new Error('expected an IBAN');
  const digits = (text.slice(4) + text.slice(0, 4)).replace(/[A-Z]/g, (char) => char.charCodeAt(0) - 55);
  return BigInt(digits) % 97n === 1n ? 'valid' : 'invalid';
}
