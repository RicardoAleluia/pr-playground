export const description = 'Classify a triangle by its three sides';

export function run(args) {
  const [a, b, c] = args.map(Number).sort((x, y) => x - y);
  if (args.length !== 3 || !(a > 0) || !(a + b > c)) throw new Error('expected three sides that form a triangle');
  const sides = new Set([a, b, c]).size;
  const difference = a * a + b * b - c * c;
  const angle = Math.abs(difference) < 1e-9 * c * c ? 'right' : difference > 0 ? 'acute' : 'obtuse';
  return `${['equilateral', 'isosceles', 'scalene'][sides - 1]}, ${angle}`;
}
