export const description = 'Reverse DNS name of an IPv4 address';

export function run([input]) {
  const parts = /^\d+\.\d+\.\d+\.\d+$/.test(input ?? '') ? input.split('.').map(Number) : [256];
  if (!parts.every((part) => part <= 255)) throw new Error('expected an address such as 192.168.1.1');
  return `${parts.reverse().join('.')}.in-addr.arpa`;
}
