export const description = 'Count each item, in order of appearance';

export function run(items) {
  const counts = new Map();
  for (const item of items) counts.set(item, (counts.get(item) ?? 0) + 1);
  return [...counts].map(([item, count]) => `${item}: ${count}`).join('\n');
}
