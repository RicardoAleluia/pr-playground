export const description = 'Arithmetic sequence: arithmetic <first> <step> <count>';

export function run(args) {
  const [first, step, count] = args.map(Number);
  if (!Number.isFinite(first) || !Number.isFinite(step) || !Number.isInteger(count) || count < 1) {
    throw new Error('expected <first> <step> <count>');
  }
  return Array.from({ length: count }, (_, index) => Number((first + index * step).toFixed(10))).join(' ');
}
