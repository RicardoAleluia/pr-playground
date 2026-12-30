export const description = 'Convert a hex colour to CMYK';

export function run([color]) {
  const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color ?? '');
  if (!match) throw new Error('expected a colour such as #ff8800');
  const parts = match.slice(1).map((part) => Number.parseInt(part, 16));
  const high = Math.max(...parts);
  const inks = parts.map((part) => (high ? 1 - part / high : 0));
  return `cmyk(${[...inks, 1 - high / 255].map((ink) => `${Math.round(ink * 100)}%`).join(', ')})`;
}
