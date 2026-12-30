export const description = 'Draw a hollow rectangle: rectangle <width> <height>';

export function run(args) {
  const [width, height] = args.map(Number);
  if (![width, height].every((side) => Number.isInteger(side) && side >= 2)) {
    throw new Error('expected a width and height of at least 2');
  }
  const edge = '*'.repeat(width);
  const middle = `*${' '.repeat(width - 2)}*`;
  return [edge, ...Array(height - 2).fill(middle), edge].join('\n');
}
