export const description = 'Swap the rows and columns of simple CSV';

export function run(args) {
  const rows = args.join(' ').trim().split(/\r?\n/).map((line) => line.split(','));
  if (!args.length || !rows.every((row) => row.length === rows[0].length)) throw new Error('expected rows of the same length');
  return rows[0].map((_, column) => rows.map((row) => row[column]).join(',')).join('\n');
}
