export const description = 'Rotate characters to the left: rotate-text <count> <text>';

export function run([count, ...rest]) {
  const chars = [...rest.join(' ')];
  const offset = Number(count);
  if (!Number.isInteger(offset) || !chars.length) throw new Error('expected <count> <text>');
  const start = ((offset % chars.length) + chars.length) % chars.length;
  return [...chars.slice(start), ...chars.slice(0, start)].join('');
}
