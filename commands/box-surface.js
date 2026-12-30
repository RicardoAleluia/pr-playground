export const description = 'Surface area of a box: box-surface <length> <width> <height>';

export function run(args) {
  const [a, b, c] = args.map(Number);
  if (args.length !== 3 || !(a > 0) || !(b > 0) || !(c > 0)) throw new Error('expected three positive sides');
  return String(Number((2 * (a * b + b * c + a * c)).toFixed(4)));
}
