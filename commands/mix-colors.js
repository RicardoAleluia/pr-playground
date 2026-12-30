export const description = 'Mix two hex colours: mix-colors <hex> <hex> [percent of second]';

const parse = (color) => {
  const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color ?? '');
  if (!match) throw new Error('expected two colours such as #ff0000 #0000ff');
  return match.slice(1).map((part) => Number.parseInt(part, 16));
};

export function run([left, right, amount = '50']) {
  const [a, b, share] = [parse(left), parse(right), Number(amount) / 100];
  if (!(share >= 0 && share <= 1)) throw new Error('expected a percentage from 0 to 100');
  return `#${a.map((part, index) => Math.round(part + (b[index] - part) * share).toString(16).padStart(2, '0')).join('')}`;
}
