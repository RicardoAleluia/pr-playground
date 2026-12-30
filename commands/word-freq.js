export const description = 'Count each word, most frequent first';

export function run(args) {
  const counts = new Map();
  for (const word of args.join(' ').toLowerCase().match(/[\p{L}\d'-]+/gu) ?? []) {
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1]).map(([word, count]) => `${word}: ${count}`).join('\n');
}
