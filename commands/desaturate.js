export const description = 'Move a colour towards gray: desaturate <hex> <percent>';

export function run([color, amount]) {
  const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color ?? '');
  const share = Number(amount) / 100;
  if (!match || !(share >= 0 && share <= 1)) throw new Error('expected a colour such as #ff8800 and a percentage');
  const parts = match.slice(1).map((part) => Number.parseInt(part, 16));
  const middle = (Math.max(...parts) + Math.min(...parts)) / 2;
  return `#${parts.map((part) => Math.round(part + (middle - part) * share).toString(16).padStart(2, '0')).join('')}`;
}
