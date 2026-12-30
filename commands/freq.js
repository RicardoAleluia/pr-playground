export const description = 'Count each character, most frequent first';

export function run(args) {
  const counts = new Map();
  for (const char of args.join('')) counts.set(char, (counts.get(char) ?? 0) + 1);
  return [...counts]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([char, count]) => `${char}:${count}`)
    .join(' ');
}
