export const description = 'Print the first item';

export function run(items) {
  if (!items.length) throw new Error('expected one or more items');
  return items[0];
}
