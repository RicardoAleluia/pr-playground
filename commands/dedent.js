export const description = 'Remove the indentation shared by all lines';

export function run(args) {
  const lines = args.join(' ').split('\n');
  const depths = lines.filter((line) => line.trim()).map((line) => line.search(/\S/));
  const depth = depths.length ? Math.min(...depths) : 0;
  return lines.map((line) => line.slice(depth)).join('\n');
}
