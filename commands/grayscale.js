export const description = 'Convert a hex colour to gray';

export function run([color]) {
  const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color ?? '');
  if (!match) throw new Error('expected a colour such as #ff8800');
  const [r, g, b] = match.slice(1).map((part) => Number.parseInt(part, 16));
  return `#${Math.round(0.299 * r + 0.587 * g + 0.114 * b).toString(16).padStart(2, '0').repeat(3)}`;
}
