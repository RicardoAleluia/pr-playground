export const description = 'Turn a colour around the wheel: rotate-hue <hex> <degrees>';

export function run([color, degrees]) {
  const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color ?? '');
  if (!match || !degrees?.trim() || !Number.isFinite(Number(degrees))) throw new Error('expected <hex> <degrees>');
  const [r, g, b] = match.slice(1).map((part) => Number.parseInt(part, 16));
  const [high, low] = [Math.max(r, g, b), Math.min(r, g, b)];
  const range = high - low;
  let hue = 0;
  if (range) hue = high === r ? (g - b) / range : high === g ? (b - r) / range + 2 : (r - g) / range + 4;
  const turn = (((hue + Number(degrees) / 60) % 6) + 6) % 6;
  const channel = (offset) => {
    const k = (offset + turn) % 6;
    return Math.round(high - range * Math.max(0, Math.min(k, 4 - k, 1))).toString(16).padStart(2, '0');
  };
  return `#${channel(5)}${channel(3)}${channel(1)}`;
}
