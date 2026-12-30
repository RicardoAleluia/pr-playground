export const description = 'Draw a right triangle of stars';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([height]) {
  return Array.from({ length: parse(height) }, (_, row) => '*'.repeat(row + 1)).join('\n');
}
