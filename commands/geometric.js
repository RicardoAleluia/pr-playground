export const description = 'Geometric sequence: geometric <first> <ratio> <count>';

export function run(args) {
  const [first, ratio, count] = args.map(Number);
  if (!Number.isFinite(first) || !Number.isFinite(ratio) || !Number.isInteger(count) || count < 1) {
    throw new Error('expected <first> <ratio> <count>');
  }
  return Array.from({ length: count }, (_, index) => Number((first * ratio ** index).toFixed(10))).join(' ');
}
