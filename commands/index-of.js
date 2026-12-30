export const description = 'Position of text, from 0: index-of <needle> <text>';

export function run([needle, ...rest]) {
  if (!needle) throw new Error('expected <needle> <text>');
  return String(rest.join(' ').indexOf(needle));
}
