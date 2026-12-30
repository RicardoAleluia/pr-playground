export const description = 'Swap rows and columns of a matrix such as 1,2;3,4';

export function run([input]) {
  const rows = (input ?? '').split(';').map((row) => row.split(','));
  if (!input || !rows.every((row) => row.length === rows[0].length)) throw new Error('expected a matrix such as 1,2;3,4');
  return rows[0].map((_, column) => rows.map((row) => row[column]).join(',')).join(';');
}
