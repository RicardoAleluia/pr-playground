export const description = 'Winner of a tic-tac-toe board such as XOX.O..OX';

export function run([board = '']) {
  const cells = board.toUpperCase();
  if (!/^[XO.]{9}$/.test(cells)) throw new Error('expected 9 cells with X, O or .');
  const lines = ['012', '345', '678', '036', '147', '258', '048', '246'];
  const winners = new Set(lines.map(([a, b, c]) => (cells[a] !== '.' && cells[a] === cells[b] && cells[b] === cells[c] ? cells[a] : '')).filter(Boolean));
  if (winners.size === 1) return `${[...winners][0]} wins`;
  if (winners.size > 1) throw new Error('both players have a line');
  return cells.includes('.') ? 'in progress' : 'draw';
}
