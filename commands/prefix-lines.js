export const description = 'Add text before each line: prefix-lines <prefix> <text>';

export function run([prefix, ...rest]) {
  if (!prefix || !rest.length) throw new Error('expected <prefix> <text>');
  return rest.join('\n').split('\n').map((line) => prefix + line).join('\n');
}
