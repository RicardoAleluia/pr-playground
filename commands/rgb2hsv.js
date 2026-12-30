export const description = 'Convert RGB to HSV: rgb2hsv <r> <g> <b>';

export function run(args) {
  const parts = args.map(Number);
  if (parts.length !== 3 || !parts.every((part) => part >= 0 && part <= 255)) throw new Error('expected three numbers from 0 to 255');
  const [r, g, b] = parts.map((part) => part / 255);
  const high = Math.max(r, g, b);
  const range = high - Math.min(r, g, b);
  let hue = 0;
  if (range) hue = high === r ? ((g - b) / range + 6) % 6 : high === g ? (b - r) / range + 2 : (r - g) / range + 4;
  return `hsv(${Math.round(hue * 60) % 360}, ${Math.round(high ? (range / high) * 100 : 0)}%, ${Math.round(high * 100)}%)`;
}
