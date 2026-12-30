export const description = 'Convert a subnet mask to a prefix length';

export function run([input]) {
  const parts = /^\d+\.\d+\.\d+\.\d+$/.test(input ?? '') ? input.split('.').map(Number) : [256];
  const bits = parts.map((part) => part.toString(2).padStart(8, '0')).join('');
  if (!parts.every((part) => part <= 255) || !/^1*0*$/.test(bits)) throw new Error('expected a mask such as 255.255.255.0');
  return `/${bits.replaceAll('0', '').length}`;
}
