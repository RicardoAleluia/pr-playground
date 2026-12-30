export const description = 'Write an IPv4 address in binary';

export function run([input]) {
  const parts = /^\d+\.\d+\.\d+\.\d+$/.test(input ?? '') ? input.split('.').map(Number) : [256];
  if (!parts.every((part) => part <= 255)) throw new Error('expected an address such as 192.168.1.1');
  return parts.map((part) => part.toString(2).padStart(8, '0')).join('.');
}
