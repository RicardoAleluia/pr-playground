export const description = 'Check and format a Portuguese phone number';

export function run(args) {
  const match = /^(?:(?:\+|00)351)?([239]\d{8})$/.exec(args.join('').replace(/[\s-]/g, ''));
  if (!match || /^9[^1236]/.test(match[1])) throw new Error('expected a Portuguese phone number');
  return `+351 ${match[1].match(/.{3}/g).join(' ')}`;
}
