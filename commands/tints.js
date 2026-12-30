export const description = 'List n tints of a colour, from the colour to white';

export function run([color, amount = '5']) {
  const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color ?? '');
  const count = Number(amount);
  if (!match || !Number.isInteger(count) || count < 2 || count > 256) throw new Error('expected a colour and a count from 2 to 256');
  const parts = match.slice(1).map((part) => Number.parseInt(part, 16));
  return Array.from({ length: count }, (_, index) => (
    `#${parts.map((part) => Math.round(part + ((255 - part) * index) / (count - 1)).toString(16).padStart(2, '0')).join('')}`
  )).join(' ');
}
