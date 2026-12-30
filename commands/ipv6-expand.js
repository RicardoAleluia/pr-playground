import { isIPv6 } from 'node:net';

export const description = 'Write an IPv6 address in full';

export function run([input]) {
  if (!isIPv6(input ?? '') || /[.%]/.test(input)) throw new Error('expected an IPv6 address such as 2001:db8::1');
  const [left, right] = input.toLowerCase().split('::').map((side) => (side ? side.split(':') : []));
  const groups = right ? [...left, ...Array(8 - left.length - right.length).fill('0'), ...right] : left;
  return groups.map((group) => group.padStart(4, '0')).join(':');
}
