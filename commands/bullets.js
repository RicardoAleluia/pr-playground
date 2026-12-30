export const description = 'Print each item as a bullet';

export function run(items) {
  if (!items.length) throw new Error('expected one or more items');
  return items.map((item) => `- ${item}`).join('\n');
}
