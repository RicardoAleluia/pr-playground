export const description = 'Pixels per inch of a screen: ppi <width> <height> <inches>';

export function run(args) {
  const [width, height, inches] = args.map(Number);
  if (args.length !== 3 || ![width, height, inches].every((value) => value > 0)) throw new Error('expected a positive <width> <height> <inches>');
  return String(Number((Math.hypot(width, height) / inches).toPrecision(6)));
}
