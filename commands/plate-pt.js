export const description = 'Check the format of a Portuguese number plate';

export function run(args) {
  const text = args.join('').replace(/[\s-]/g, '').toUpperCase();
  return /^(?:[A-Z]{2}\d{4}|\d{4}[A-Z]{2}|\d{2}[A-Z]{2}\d{2}|[A-Z]{2}\d{2}[A-Z]{2})$/.test(text) ? 'yes' : 'no';
}
