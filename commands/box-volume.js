export const description = 'Volume of a box: box-volume <length> <width> <height>';

export function run(args) {
  const sides = args.map(Number);
  if (sides.length !== 3 || !sides.every((side) => side > 0)) throw new Error('expected three positive sides');
  return String(Number((sides[0] * sides[1] * sides[2]).toFixed(4)));
}
