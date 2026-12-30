export const description = 'Missing side of a right triangle: leg <hypotenuse> <side>';

export function run(args) {
  const [long, side] = args.map(Number);
  if (args.length !== 2 || !(side > 0) || !(long > side)) throw new Error('expected <hypotenuse> <side>, longest first');
  return String(Number(Math.sqrt(long * long - side * side).toFixed(4)));
}
