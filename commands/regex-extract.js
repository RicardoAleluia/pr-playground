export const description = 'List every match: regex-extract <pattern> <text>';

export function run([pattern, ...rest]) {
  let regex;
  try {
    regex = new RegExp(pattern, 'gu');
  } catch {
    throw new Error('invalid pattern');
  }
  if (!pattern) throw new Error('expected <pattern> <text>');
  return [...rest.join(' ').matchAll(regex)].map(([match]) => match).join('\n') || 'none';
}
