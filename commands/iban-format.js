export const description = 'Write an IBAN in groups of four';

export function run(args) {
  const text = args.join('').replace(/\s/g, '').toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z\d]{11,30}$/.test(text)) throw new Error('expected an IBAN');
  return text.match(/.{1,4}/g).join(' ');
}
