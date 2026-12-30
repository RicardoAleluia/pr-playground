export const description = 'Every position of text: positions <needle> <text>';

export function run([needle, ...rest]) {
  if (!needle) throw new Error('expected <needle> <text>');
  const text = rest.join(' ');
  const found = [];
  for (let index = text.indexOf(needle); index !== -1; index = text.indexOf(needle, index + 1)) found.push(index);
  return found.length ? found.join(' ') : 'none';
}
