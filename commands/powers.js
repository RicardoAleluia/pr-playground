export const description = 'List powers: powers <base> <count>, starting at 1';

export function run([base, length]) {
  const count = Number(length);
  if (!/^-?\d+$/.test(base ?? '') || !Number.isInteger(count) || count < 1) throw new Error('expected <base> <count>');
  return Array.from({ length: count }, (_, index) => BigInt(base) ** BigInt(index)).join(' ');
}
