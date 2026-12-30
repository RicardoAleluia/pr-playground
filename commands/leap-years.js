export const description = 'List the leap years between two years';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([from, to]) {
  const [start, end] = [parse(from), parse(to)];
  if (end < start || end - start > 10_000) throw new Error('expected <from> <to>, up to 10000 years apart');
  return Array.from({ length: end - start + 1 }, (_, index) => start + index)
    .filter((year) => year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0))
    .join(' ') || 'none';
}
