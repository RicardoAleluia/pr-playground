export const description = 'List numbers: range <start> <end> [step]';

export function run([first, last, by = '1']) {
  const [start, end, step] = [first, last, by].map(Number);
  if (![start, end, step].every(Number.isInteger) || step < 1) throw new Error('expected <start> <end> [step]');
  const count = Math.floor(Math.abs(end - start) / step) + 1;
  if (count > 10_000) throw new Error('range is too long');
  return Array.from({ length: count }, (_, index) => start + index * step * Math.sign(end - start)).join(' ');
}
