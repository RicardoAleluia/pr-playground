export const description = 'Check a finished sudoku written as 81 digits';

export function run(args) {
  const cells = args.join('').replace(/\s/g, '');
  if (!/^[1-9]{81}$/.test(cells)) throw new Error('expected 81 digits from 1 to 9');
  const groups = Array.from({ length: 27 }, () => new Set());
  [...cells].forEach((digit, index) => {
    const [row, column] = [Math.floor(index / 9), index % 9];
    for (const group of [row, 9 + column, 18 + Math.floor(row / 3) * 3 + Math.floor(column / 3)]) groups[group].add(digit);
  });
  return groups.every((group) => group.size === 9) ? 'valid' : 'invalid';
}
