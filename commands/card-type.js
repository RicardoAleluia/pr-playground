export const description = 'Network of a payment card from its first digits';

const networks = [
  ['Visa', /^4/],
  ['Mastercard', /^(?:5[1-5]|222[1-9]|22[3-9]|2[3-6]|27[01]|2720)/],
  ['American Express', /^3[47]/],
  ['Discover', /^(?:6011|64[4-9]|65)/],
  ['Diners Club', /^3(?:0[0-5]|[68])/],
  ['JCB', /^35(?:2[89]|[3-8])/],
];

export function run(args) {
  const digits = args.join('').replace(/[\s-]/g, '');
  if (!/^\d{4,19}$/.test(digits)) throw new Error('expected 4 to 19 digits');
  return networks.find(([, pattern]) => pattern.test(digits))?.[0] ?? 'unknown';
}
