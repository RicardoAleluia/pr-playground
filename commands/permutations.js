export const description = 'List the orderings of up to 6 items';

const permute = (items) => (items.length < 2
  ? [items]
  : items.flatMap((item, index) => permute(items.toSpliced(index, 1)).map((rest) => [item, ...rest])));

export function run(items) {
  if (!items.length || items.length > 6) throw new Error('expected 1 to 6 items');
  return permute(items).map((order) => order.join(' ')).join('\n');
}
