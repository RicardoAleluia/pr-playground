export const description = 'Match a wildcard pattern: glob-match <pattern> <text>';

export function run([pattern, ...rest]) {
  if (!pattern) throw new Error('expected <pattern> <text>');
  const source = pattern.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.');
  return new RegExp(`^${source}$`, 's').test(rest.join(' ')) ? 'yes' : 'no';
}
