export const description = 'List every subset of up to 8 items';

export function run(items) {
  if (!items.length || items.length > 8) throw new Error('expected 1 to 8 items');
  return Array.from({ length: 2 ** items.length }, (_, bits) => (
    `{${items.filter((_item, index) => bits & (1 << index)).join(', ')}}`
  )).join('\n');
}
