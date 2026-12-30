export const description = 'Swap two words in text: swap-words <a> <b> <text>';

export function run([a, b, ...rest]) {
  if (!a || !b || !rest.length) throw new Error('expected <a> <b> <text>');
  return rest.join(' ').split(/([\p{L}\d_]+)/u).map((part) => (part === a ? b : part === b ? a : part)).join('');
}
