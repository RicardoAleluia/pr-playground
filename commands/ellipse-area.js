export const description = 'Area of an ellipse from its two radii';

export function run(args) {
  const [a, b] = args.map(Number);
  if (args.length !== 2 || !(a > 0) || !(b > 0)) throw new Error('expected two positive radii');
  return String(Number((Math.PI * a * b).toFixed(4)));
}
