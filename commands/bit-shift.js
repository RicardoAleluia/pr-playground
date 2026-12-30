export const description = 'Shift bits: bit-shift <number> <places>, negative to the right';

export function run([input, places]) {
  const shift = Number(places);
  if (!/^\d+$/.test(input ?? '') || places === undefined || !Number.isInteger(shift) || Math.abs(shift) > 1024) throw new Error('expected <number> <places>');
  return String(shift < 0 ? BigInt(input) >> BigInt(-shift) : BigInt(input) << BigInt(shift));
}
