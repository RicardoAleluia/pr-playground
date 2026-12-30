export const description = 'Count paragraphs separated by blank lines';

export function run(args) {
  return String(args.join(' ').split(/\n\s*\n/).filter((block) => block.trim()).length);
}
