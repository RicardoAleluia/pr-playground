export const description = 'Yearly growth rate: cagr <start> <end> <years>';

export function run(args) {
  const [start, end, years] = args.map(Number);
  if (args.length !== 3 || !(start > 0) || !(end >= 0) || !(years > 0)) throw new Error('expected <start> <end> <years>');
  return `${Number((((end / start) ** (1 / years) - 1) * 100).toFixed(2))}%`;
}
