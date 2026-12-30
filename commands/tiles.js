export const description = 'Tiles to cover a floor: tiles <m²> <width cm> <height cm> [waste %]';

export function run(args) {
  const [area, width, height, waste = 10] = args.map(Number);
  if (args.length < 3 || ![area, width, height].every((value) => value > 0) || !(waste >= 0)) throw new Error('expected <m²> <width cm> <height cm> [waste %]');
  return String(Math.ceil(Number((((area * 10_000) / (width * height)) * (1 + waste / 100)).toFixed(6))));
}
