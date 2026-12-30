export const description = 'Print the most frequent word';

export function run(args) {
  const counts = new Map();
  for (const word of args.join(' ').toLowerCase().match(/[\p{L}\d'-]+/gu) ?? []) {
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  if (!counts.size) throw new Error('expected some words');
  return [...counts].reduce((best, entry) => (entry[1] > best[1] ? entry : best))[0];
}
