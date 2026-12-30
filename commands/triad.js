export const description = 'Two colours that form a triad with a hex colour';

export function run([color]) {
  const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color ?? '');
  if (!match) throw new Error('expected a colour such as #ff8800');
  const [r, g, b] = match.slice(1).map((part) => part.toLowerCase());
  return `#${b}${r}${g} #${g}${b}${r}`;
}
