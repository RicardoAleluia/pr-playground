export const description = 'Group the words that are anagrams of each other';

export function run(words) {
  const groups = new Map();
  for (const word of words) {
    const key = [...word.toLowerCase()].sort().join('');
    groups.set(key, [...(groups.get(key) ?? []), word]);
  }
  return [...groups.values()].map((group) => group.join(' ')).join('\n');
}
