export const description = "Two's complement bits of a number: twos-comp <number> [bits]";

export function run([input, size = '8']) {
  const bits = Number(size);
  if (!/^-?\d+$/.test(input ?? '') || !Number.isInteger(bits) || bits < 2 || bits > 64) throw new Error('expected <number> [bits]');
  const [value, limit] = [BigInt(input), 2n ** BigInt(bits - 1)];
  if (value < -limit || value >= limit) throw new Error('the number does not fit in the bits');
  return BigInt.asUintN(bits, value).toString(2).padStart(bits, '0');
}
