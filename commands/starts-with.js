export const description = 'Check a prefix: starts-with <prefix> <text>';

export function run([prefix, ...rest]) {
  if (!prefix || !rest.length) throw new Error('expected <prefix> <text>');
  return rest.join(' ').startsWith(prefix) ? 'yes' : 'no';
}
