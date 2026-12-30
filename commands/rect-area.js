export const description = 'Area of a rectangle: rect-area <width> <height>';

export function run(args) {
  const [width, height] = args.map(Number);
  if (args.length !== 2 || !(width > 0) || !(height > 0)) throw new Error('expected a positive <width> <height>');
  return String(Number((width * height).toFixed(4)));
}
