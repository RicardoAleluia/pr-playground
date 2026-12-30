export const description = 'Print the last item';

export function run(items) {
  if (!items.length) throw new Error('expected one or more items');
  return items.at(-1);
}
