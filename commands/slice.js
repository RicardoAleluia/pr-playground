export const description = 'Cut out characters: slice <start> <end> <text>';

export function run([start, end, ...rest]) {
  const [from, to] = [Number(start), Number(end)];
  if (!Number.isInteger(from) || !Number.isInteger(to)) throw new Error('expected <start> <end> <text>');
  return [...rest.join(' ')].slice(from, to).join('');
}
