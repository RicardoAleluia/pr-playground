import { isIP } from 'node:net';

export const description = 'Tell whether text is an IPv4 or IPv6 address';

export function run([input]) {
  const version = isIP(input ?? '');
  return version ? `IPv${version}` : 'no';
}
