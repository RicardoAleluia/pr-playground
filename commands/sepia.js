export const description = 'Apply a sepia tone to a hex colour';

export function run([color]) {
  const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color ?? '');
  if (!match) throw new Error('expected a colour such as #ff8800');
  const [r, g, b] = match.slice(1).map((part) => Number.parseInt(part, 16));
  return `#${[[0.393, 0.769, 0.189], [0.349, 0.686, 0.168], [0.272, 0.534, 0.131]]
    .map(([x, y, z]) => Math.min(255, Math.round(x * r + y * g + z * b)).toString(16).padStart(2, '0')).join('')}`;
}
