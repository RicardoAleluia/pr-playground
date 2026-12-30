export const description = 'Convert an integer to an IPv4 address';

export function run([input]) {
  const value = Number(input);
  if (!/^\d+$/.test(input ?? '') || value > 0xffffffff) throw new Error('expected a number from 0 to 4294967295');
  return [24, 16, 8, 0].map((shift) => (value >>> shift) & 255).join('.');
}
