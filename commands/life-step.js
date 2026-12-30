export const description = 'Next step of the Game of Life, rows such as .#. .#. .#.';

export function run(rows) {
  if (!rows.length || !rows.every((row) => /^[.#]+$/.test(row) && row.length === rows[0].length)) throw new Error('expected rows of . and # with the same length');
  const around = [-1, 0, 1].flatMap((y) => [-1, 0, 1].map((x) => [y, x])).filter(([y, x]) => y || x);
  return rows.map((row, y) => [...row].map((cell, x) => {
    const alive = around.filter(([dy, dx]) => rows[y + dy]?.[x + dx] === '#').length;
    return alive === 3 || (alive === 2 && cell === '#') ? '#' : '.';
  }).join('')).join('\n');
}
