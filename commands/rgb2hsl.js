export const description = 'Convert RGB to HSL: rgb2hsl <r> <g> <b>';

export function run(args) {
  const parts = args.map(Number);
  if (parts.length !== 3 || !parts.every((part) => part >= 0 && part <= 255)) throw new Error('expected three numbers from 0 to 255');
  const [r, g, b] = parts.map((part) => part / 255);
  const [high, low] = [Math.max(r, g, b), Math.min(r, g, b)];
  const [light, range] = [(high + low) / 2, high - low];
  if (!range) return `hsl(0, 0%, ${Math.round(light * 100)}%)`;
  const hue = high === r ? ((g - b) / range + 6) % 6 : high === g ? (b - r) / range + 2 : (r - g) / range + 4;
  const saturation = range / (1 - Math.abs(2 * light - 1));
  return `hsl(${Math.round(hue * 60) % 360}, ${Math.round(saturation * 100)}%, ${Math.round(light * 100)}%)`;
}
