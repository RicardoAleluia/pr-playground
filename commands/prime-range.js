export const description = 'List the primes between two numbers, up to 100000 apart';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

const isPrime = (value) => {
  for (let divisor = 2; divisor * divisor <= value; divisor += 1) if (value % divisor === 0) return false;
  return value > 1;
};

export function run([from, to]) {
  const [start, end] = [parse(from), parse(to)];
  if (end < start || end - start > 100_000 || end > 1e10) throw new Error('expected <from> <to>, up to 100000 apart');
  return Array.from({ length: end - start + 1 }, (_, index) => start + index).filter(isPrime).join(' ') || 'none';
}
