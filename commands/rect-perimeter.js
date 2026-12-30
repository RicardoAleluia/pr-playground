export const description = 'Perimeter of a rectangle: rect-perimeter <width> <height>';

export function run(args) {
  const [width, height] = args.map(Number);
  if (args.length !== 2 || !(width > 0) || !(height > 0)) throw new Error('expected a positive <width> <height>');
  return String(Number((2 * (width + height)).toFixed(4)));
}
