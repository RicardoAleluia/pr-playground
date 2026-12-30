export const description = 'Convert a hex colour to RGB';

export function run([input]) {
  const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(input ?? '');
  if (!match) throw new Error('expected a colour such as #ff8800');
  return `rgb(${match.slice(1).map((part) => Number.parseInt(part, 16)).join(', ')})`;
}
