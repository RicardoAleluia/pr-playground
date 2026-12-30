export const description = 'Text after the first match: after <mark> <text>';

export function run([mark, ...rest]) {
  if (!mark) throw new Error('expected <mark> <text>');
  const text = rest.join(' ');
  return text.includes(mark) ? text.slice(text.indexOf(mark) + mark.length) : '';
}
