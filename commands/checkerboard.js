export const description = 'Draw a checkerboard with n squares per side';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([size]) {
  const side = parse(size);
  const row = (offset) => Array.from({ length: side }, (_, column) => ((column + offset) % 2 ? '.' : '#')).join('');
  return Array.from({ length: side }, (_, index) => row(index)).join('\n');
}
