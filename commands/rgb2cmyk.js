export const description = 'Convert RGB to CMYK: rgb2cmyk <r> <g> <b>';

export function run(args) {
  const parts = args.map(Number);
  if (parts.length !== 3 || !parts.every((part) => part >= 0 && part <= 255)) throw new Error('expected three numbers from 0 to 255');
  const high = Math.max(...parts);
  const inks = parts.map((part) => (high ? 1 - part / high : 0));
  return `cmyk(${[...inks, 1 - high / 255].map((ink) => `${Math.round(ink * 100)}%`).join(', ')})`;
}
