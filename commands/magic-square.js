export const description = 'Magic square with an odd number of rows';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const size = parse(input);
  if (size % 2 === 0 || size > 31) throw new Error('expected an odd number up to 31');
  const grid = Array.from({ length: size }, () => Array(size).fill(0));
  let [row, column] = [0, (size - 1) / 2];
  for (let value = 1; value <= size * size; value += 1) {
    grid[row][column] = value;
    const [up, right] = [(row + size - 1) % size, (column + 1) % size];
    if (grid[up][right]) row = (row + 1) % size;
    else [row, column] = [up, right];
  }
  const width = String(size * size).length;
  return grid.map((line) => line.map((value) => String(value).padStart(width)).join(' ')).join('\n');
}
