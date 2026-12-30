export const description = 'Percentage: percent <part> <total>';

export function run(args) {
  const [part, total] = args.map(Number);
  if (args.length !== 2 || Number.isNaN(part) || !total) throw new Error('expected <part> <total>');
  return `${Number(((part / total) * 100).toFixed(2))}%`;
}
