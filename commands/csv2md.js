export const description = 'Convert simple CSV to a Markdown table';

export function run(args) {
  const rows = args.join(' ').trim().split(/\r?\n/).map((line) => line.split(',').map((cell) => cell.trim().replaceAll('|', '\\|')));
  if (rows.length < 2 || !rows.every((row) => row.length === rows[0].length)) throw new Error('expected rows of the same length');
  const [header, ...body] = rows;
  return [header, header.map(() => '---'), ...body].map((row) => `| ${row.join(' | ')} |`).join('\n');
}
