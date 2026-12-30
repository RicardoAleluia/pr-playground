export const description = 'Build a Markdown link: md-link <url> <text>';

export function run([url, ...rest]) {
  if (!url || !rest.length) throw new Error('expected <url> <text>');
  return `[${rest.join(' ').replace(/[[\]]/g, '\\$&')}](${url.replace(/[()\s]/g, (char) => `%${char.charCodeAt(0).toString(16).padStart(2, '0')}`)})`;
}
