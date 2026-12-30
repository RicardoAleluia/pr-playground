export const description = 'Print the shortest word';

export function run(args) {
  if (!args.length) throw new Error('expected at least one word');
  return args.reduce((best, word) => (word.length < best.length ? word : best));
}
