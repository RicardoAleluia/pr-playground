export const description = 'Rotate items to the left: rotate <count> <items>';

export function run([count, ...items]) {
  const offset = Number(count);
  if (!Number.isInteger(offset) || !items.length) throw new Error('expected <count> <items>');
  const start = ((offset % items.length) + items.length) % items.length;
  return [...items.slice(start), ...items.slice(0, start)].join(' ');
}
