export const description = 'Evenly spaced numbers: linspace <start> <end> <count>';

export function run(args) {
  const [start, end, count] = args.map(Number);
  if (!Number.isFinite(start) || !Number.isFinite(end) || !Number.isInteger(count) || count < 2 || count > 10_000) {
    throw new Error('expected <start> <end> <count>, with a count from 2 to 10000');
  }
  return Array.from({ length: count }, (_, index) => Number((start + ((end - start) * index) / (count - 1)).toFixed(6))).join(' ');
}
