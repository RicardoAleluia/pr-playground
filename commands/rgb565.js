export const description = 'Convert a hex colour to 16-bit RGB565';

export function run([color]) {
  const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color ?? '');
  if (!match) throw new Error('expected a colour such as #ff8800');
  const [r, g, b] = match.slice(1).map((part) => Number.parseInt(part, 16));
  return `0x${(((r >> 3) << 11) | ((g >> 2) << 5) | (b >> 3)).toString(16).padStart(4, '0')}`;
}
