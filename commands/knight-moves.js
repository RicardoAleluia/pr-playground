export const description = 'Squares a knight can reach from a chess square';

export function run([square]) {
  const match = /^([a-h])([1-8])$/i.exec(square ?? '');
  if (!match) throw new Error('expected a square such as g1');
  const [column, row] = [match[1].toLowerCase().charCodeAt(0) - 97, Number(match[2])];
  return [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]]
    .map(([x, y]) => [column + x, row + y])
    .filter(([x, y]) => x >= 0 && x < 8 && y > 0 && y < 9)
    .map(([x, y]) => `${String.fromCharCode(97 + x)}${y}`)
    .sort()
    .join(' ');
}
