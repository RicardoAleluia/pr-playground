export const description = 'List the Gray code for n bits, up to 12';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const bits = parse(input);
  if (bits > 12) throw new Error('expected 1 to 12 bits');
  return Array.from({ length: 2 ** bits }, (_, value) => (value ^ (value >> 1)).toString(2).padStart(bits, '0')).join(' ');
}
