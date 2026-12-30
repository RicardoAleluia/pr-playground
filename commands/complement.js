export const description = 'Opposite colour on the colour wheel';

export function run([color]) {
  const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color ?? '');
  if (!match) throw new Error('expected a colour such as #ff8800');
  const parts = match.slice(1).map((part) => Number.parseInt(part, 16));
  const total = Math.max(...parts) + Math.min(...parts);
  return `#${parts.map((part) => (total - part).toString(16).padStart(2, '0')).join('')}`;
}
