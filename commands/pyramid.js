export const description = 'Draw a pyramid of stars';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([height]) {
  const rows = parse(height);
  return Array.from({ length: rows }, (_, row) => ' '.repeat(rows - row - 1) + '*'.repeat(2 * row + 1)).join('\n');
}
