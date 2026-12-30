export const description = 'Print the characters of Unicode code points';

export function run(args) {
  const points = args.map(Number);
  if (!points.length || !points.every((point) => Number.isInteger(point) && point >= 0 && point <= 0x10ffff)) {
    throw new Error('expected code points from 0 to 1114111');
  }
  return String.fromCodePoint(...points);
}
