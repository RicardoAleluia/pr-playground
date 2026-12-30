export const description = 'Colours between two colours: gradient <hex> <hex> <count>';

const parse = (color) => {
  const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color ?? '');
  if (!match) throw new Error('expected <hex> <hex> <count>');
  return match.slice(1).map((part) => Number.parseInt(part, 16));
};

export function run([left, right, amount]) {
  const [a, b, count] = [parse(left), parse(right), Number(amount)];
  if (!Number.isInteger(count) || count < 2 || count > 256) throw new Error('expected a count from 2 to 256');
  return Array.from({ length: count }, (_, index) => (
    `#${a.map((part, channel) => Math.round(part + ((b[channel] - part) * index) / (count - 1)).toString(16).padStart(2, '0')).join('')}`
  )).join(' ');
}
