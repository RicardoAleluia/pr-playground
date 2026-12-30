export const description = 'Write a fraction as a sum of unit fractions';

export function run([input]) {
  const match = /^(\d+)\/(\d+)$/.exec(input ?? '');
  let [top, bottom] = match ? [BigInt(match[1]), BigInt(match[2])] : [0n, 0n];
  if (top < 1n || top >= bottom) throw new Error('expected a fraction between 0 and 1');
  const parts = [];
  while (top) {
    const unit = (bottom + top - 1n) / top;
    parts.push(`1/${unit}`);
    [top, bottom] = [top * unit - bottom, bottom * unit];
  }
  return parts.join(' + ');
}
