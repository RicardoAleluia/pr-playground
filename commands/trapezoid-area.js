export const description = 'Area of a trapezoid: trapezoid-area <base> <base> <height>';

export function run(args) {
  const [a, b, height] = args.map(Number);
  if (args.length !== 3 || !(a > 0) || !(b > 0) || !(height > 0)) throw new Error('expected <base> <base> <height>');
  return String(Number((((a + b) / 2) * height).toFixed(4)));
}
