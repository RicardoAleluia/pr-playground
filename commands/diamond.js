export const description = 'Draw a diamond of stars with the given radius';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([radius]) {
  const size = parse(radius);
  const rows = Array.from({ length: 2 * size - 1 }, (_, row) => Math.abs(size - 1 - row));
  return rows.map((gap) => ' '.repeat(gap) + '*'.repeat(2 * (size - gap) - 1)).join('\n');
}
