export const description = 'Convert CMYK to RGB: cmyk2rgb <c> <m> <y> <k>';

export function run(args) {
  const parts = args.map((arg) => Number(arg.replace('%', '')) / 100);
  if (parts.length !== 4 || !parts.every((part) => part >= 0 && part <= 1)) throw new Error('expected four percentages');
  const [c, m, y, k] = parts;
  return `rgb(${[c, m, y].map((ink) => Math.round(255 * (1 - ink) * (1 - k))).join(', ')})`;
}
