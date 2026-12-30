export const description = 'Third side of a triangle: third-side <side> <side> <angle between>';

export function run(args) {
  const [a, b, degrees] = args.map(Number);
  if (args.length !== 3 || !(a > 0) || !(b > 0) || !(degrees > 0 && degrees < 180)) throw new Error('expected <side> <side> <degrees>');
  return String(Number(Math.sqrt(a * a + b * b - 2 * a * b * Math.cos((degrees * Math.PI) / 180)).toFixed(4)));
}
