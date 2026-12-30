import { isIPv6 } from 'node:net';

export const description = 'Write an IPv6 address in its shortest form';

export function run([input]) {
  if (!isIPv6(input ?? '') || input.includes('%')) throw new Error('expected an IPv6 address');
  return new URL(`http://[${input}]`).hostname.slice(1, -1);
}
