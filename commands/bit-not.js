export const description = 'Flip the bits of a number: bit-not <number> [bits]';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([input, size = '8']) {
  const [value, bits] = [BigInt(parse(input)), Number(size)];
  if (!Number.isInteger(bits) || bits < 1 || bits > 64 || value >= 2n ** BigInt(bits)) throw new Error('the number does not fit in the bits');
  return String(2n ** BigInt(bits) - 1n - value);
}
