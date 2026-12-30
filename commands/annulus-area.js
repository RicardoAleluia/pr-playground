export const description = 'Area of a ring: annulus-area <outer radius> <inner radius>';

export function run(args) {
  const [outer, inner] = args.map(Number);
  if (args.length !== 2 || !(inner >= 0) || !(outer > inner)) throw new Error('expected <outer radius> <inner radius>');
  return String(Number((Math.PI * (outer ** 2 - inner ** 2)).toFixed(4)));
}
