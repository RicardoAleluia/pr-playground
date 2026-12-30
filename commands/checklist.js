export const description = 'Print items as a Markdown checklist';

export function run(items) {
  if (!items.length) throw new Error('expected one or more items');
  return items.map((item) => `- [ ] ${item}`).join('\n');
}
