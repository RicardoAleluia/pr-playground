export const description = 'Check whether an IPv4 address is private (RFC 1918)';

export function run([input]) {
  const parts = /^\d+\.\d+\.\d+\.\d+$/.test(input ?? '') ? input.split('.').map(Number) : [256];
  if (!parts.every((part) => part <= 255)) throw new Error('expected an address such as 192.168.1.1');
  const [a, b] = parts;
  return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) ? 'yes' : 'no';
}
