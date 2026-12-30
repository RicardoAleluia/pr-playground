export const description = 'Draw a table from rows such as name,city Ana,Porto';

export function run(args) {
  const rows = args.map((arg) => arg.split(','));
  if (!rows.length || !rows.every((row) => row.length === rows[0].length)) throw new Error('expected rows of the same length');
  const widths = rows[0].map((_, column) => Math.max(...rows.map((row) => row[column].length)));
  const line = `+${widths.map((width) => '-'.repeat(width + 2)).join('+')}+`;
  const draw = (row) => `| ${row.map((cell, column) => cell.padEnd(widths[column])).join(' | ')} |`;
  return [line, draw(rows[0]), line, ...(rows.length > 1 ? [...rows.slice(1).map(draw), line] : [])].join('\n');
}
