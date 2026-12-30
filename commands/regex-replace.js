export const description = 'Replace every match: regex-replace <pattern> <new> <text>';

export function run([pattern, replacement, ...rest]) {
  if (!pattern || replacement === undefined) throw new Error('expected <pattern> <new> <text>');
  try {
    return rest.join(' ').replace(new RegExp(pattern, 'gu'), replacement);
  } catch {
    throw new Error('invalid pattern');
  }
}
