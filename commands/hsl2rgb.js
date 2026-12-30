export const description = 'Convert HSL to RGB: hsl2rgb <hue> <saturation> <lightness>';

export function run(args) {
  const [hue, saturation, lightness] = args.map((arg) => Number(arg.replace('%', '')));
  if (args.length !== 3 || !Number.isFinite(hue) || ![saturation, lightness].every((part) => part >= 0 && part <= 100)) {
    throw new Error('expected a hue in degrees and two percentages');
  }
  const [turn, light] = [((hue % 360) + 360) % 360, lightness / 100];
  const range = (saturation / 100) * Math.min(light, 1 - light);
  const channel = (offset) => {
    const k = (offset + turn / 30) % 12;
    return Math.round((light - range * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255);
  };
  return `rgb(${channel(0)}, ${channel(8)}, ${channel(4)})`;
}
