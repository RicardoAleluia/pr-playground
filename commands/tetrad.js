export const description = 'Three colours that form a square with a hex colour';

export function run([color]) {
  const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color ?? '');
  if (!match) throw new Error('expected a colour such as #ff8800');
  const [r, g, b] = match.slice(1).map((part) => Number.parseInt(part, 16));
  const [high, low] = [Math.max(r, g, b), Math.min(r, g, b)];
  const range = high - low;
  let hue = 0;
  if (range) hue = high === r ? ((g - b) / range + 6) % 6 : high === g ? (b - r) / range + 2 : (r - g) / range + 4;
  return [1.5, 3, 4.5].map((turn) => `#${[5, 3, 1].map((offset) => {
    const k = (offset + hue + turn) % 6;
    return Math.round(high - range * Math.max(0, Math.min(k, 4 - k, 1))).toString(16).padStart(2, '0');
  }).join('')}`).join(' ');
}
