export const description = 'Put a mark on both sides: surround <mark> <text>';

export function run([mark, ...rest]) {
  if (!mark) throw new Error('expected <mark> <text>');
  return `${mark}${rest.join(' ')}${mark}`;
}
