export const description = 'Print the longest line';

export function run(args) {
  return args.join('\n').split('\n').reduce((best, line) => (line.length > best.length ? line : best));
}
