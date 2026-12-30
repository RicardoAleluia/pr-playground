export const description = 'Even parity bit of binary digits';

export function run(args) {
  const bits = args.join('').replace(/\s/g, '');
  if (!/^[01]+$/.test(bits)) throw new Error('expected binary digits');
  return String(bits.replaceAll('0', '').length % 2);
}
