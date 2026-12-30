export const description = 'Join lines with a separator: join-lines <separator> <text>';

export function run([separator, ...rest]) {
  if (separator === undefined || !rest.length) throw new Error('expected <separator> <text>');
  return rest.join('\n').split('\n').join(separator);
}
