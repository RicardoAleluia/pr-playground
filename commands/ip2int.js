import { isIPv4 } from 'node:net';

export const description = 'Convert an IPv4 address to an integer';

export function run([input = '']) {
  if (!isIPv4(input)) throw new Error('expected an IPv4 address');
  return String(input.split('.').reduce((total, part) => total * 256 + Number(part), 0));
}
