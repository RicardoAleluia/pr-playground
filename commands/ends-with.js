export const description = 'Check a suffix: ends-with <suffix> <text>';

export function run([suffix, ...rest]) {
  if (!suffix || !rest.length) throw new Error('expected <suffix> <text>');
  return rest.join(' ').endsWith(suffix) ? 'yes' : 'no';
}
