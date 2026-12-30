export const description = 'One column of simple CSV: csv-col <number or name> <csv>';

export function run([column, ...rest]) {
  const rows = rest.join(' ').trim().split(/\r?\n/).map((line) => line.split(',').map((cell) => cell.trim()));
  const index = /^\d+$/.test(column ?? '') ? Number(column) - 1 : rows[0].indexOf(column);
  if (index < 0 || index >= rows[0].length || !rest.length) throw new Error('column not found');
  return rows.map((row) => row[index] ?? '').join('\n');
}
