export const description = 'Text before the first match: before <mark> <text>';

export function run([mark, ...rest]) {
  if (!mark) throw new Error('expected <mark> <text>');
  const text = rest.join(' ');
  return text.includes(mark) ? text.slice(0, text.indexOf(mark)) : text;
}
