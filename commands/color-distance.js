export const description = 'Distance between two hex colours, from 0 to 100';

const parse = (color) => {
  const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color ?? '');
  if (!match) throw new Error('expected two colours such as #ff0000 #0000ff');
  return match.slice(1).map((part) => Number.parseInt(part, 16));
};

export function run([left, right]) {
  const [a, b] = [parse(left), parse(right)];
  return String(Number(((Math.hypot(...a.map((part, index) => part - b[index])) / Math.hypot(255, 255, 255)) * 100).toFixed(2)));
}
