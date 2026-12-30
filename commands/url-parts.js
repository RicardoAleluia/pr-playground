export const description = 'Show the parts of a URL';

export function run([input]) {
  if (!URL.canParse(input ?? '')) throw new Error('expected a URL');
  const url = new URL(input);
  return ['protocol', 'hostname', 'port', 'pathname', 'search', 'hash']
    .filter((part) => url[part])
    .map((part) => `${part}: ${url[part]}`)
    .join('\n');
}
