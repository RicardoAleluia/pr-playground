export const description = 'Draw a Christmas tree with n rows';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const rows = parse(input);
  if (rows > 60) throw new Error('expected up to 60 rows');
  const leaves = Array.from({ length: rows }, (_, row) => ' '.repeat(rows - row - 1) + '*'.repeat(2 * row + 1));
  return [...leaves, `${' '.repeat(rows - 1)}|`].join('\n');
}
