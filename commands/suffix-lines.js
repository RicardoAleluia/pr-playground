export const description = 'Add text after each line: suffix-lines <suffix> <text>';

export function run([suffix, ...rest]) {
  if (!suffix || !rest.length) throw new Error('expected <suffix> <text>');
  return rest.join('\n').split('\n').map((line) => line + suffix).join('\n');
}
