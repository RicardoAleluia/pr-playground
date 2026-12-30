export const description = 'Print items as a numbered list';

export function run(items) {
  if (!items.length) throw new Error('expected one or more items');
  const width = String(items.length).length;
  return items.map((item, index) => `${String(index + 1).padStart(width)}. ${item}`).join('\n');
}
