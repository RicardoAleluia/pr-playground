export const description = 'Determinant of a square matrix such as 1,2;3,4';

const minor = (rows, column) => rows.slice(1).map((row) => row.filter((_, index) => index !== column));
const det = (rows) => (rows.length === 1
  ? rows[0][0]
  : rows[0].reduce((total, value, column) => total + (column % 2 ? -1 : 1) * value * det(minor(rows, column)), 0));

export function run([input = '']) {
  const rows = input.split(';').map((row) => row.split(',').map(Number));
  if (!input || rows.length > 8 || !rows.every((row) => row.length === rows.length && row.every(Number.isFinite))) {
    throw new Error('expected a square matrix such as 1,2;3,4');
  }
  return String(det(rows));
}
