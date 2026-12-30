export const description = 'Area of a triangle from its three sides';

export function run(args) {
  const [a, b, c] = args.map(Number).sort((x, y) => x - y);
  if (args.length !== 3 || !(a > 0) || !(a + b > c)) throw new Error('expected three sides that form a triangle');
  const half = (a + b + c) / 2;
  return String(Number(Math.sqrt(half * (half - a) * (half - b) * (half - c)).toFixed(4)));
}
