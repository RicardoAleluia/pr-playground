export const description = 'Angles of a triangle from its three sides';

export function run(args) {
  const [a, b, c] = args.map(Number);
  if (args.length !== 3 || !(a > 0 && b > 0 && c > 0) || !(a + b > c && a + c > b && b + c > a)) {
    throw new Error('expected three sides that form a triangle');
  }
  const angle = (opposite, x, y) => (Math.acos((x * x + y * y - opposite * opposite) / (2 * x * y)) * 180) / Math.PI;
  return [angle(a, b, c), angle(b, a, c), angle(c, a, b)].map((value) => Number(value.toFixed(2))).join(' ');
}
