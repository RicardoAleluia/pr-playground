export const description = 'Convert HSV to RGB: hsv2rgb <hue> <saturation> <value>';

export function run(args) {
  const [hue, saturation, value] = args.map((arg) => Number(arg.replace('%', '')));
  if (args.length !== 3 || !Number.isFinite(hue) || ![saturation, value].every((part) => part >= 0 && part <= 100)) {
    throw new Error('expected a hue in degrees and two percentages');
  }
  const turn = ((hue % 360) + 360) % 360;
  const channel = (offset) => {
    const k = (offset + turn / 60) % 6;
    return Math.round((value / 100) * (1 - (saturation / 100) * Math.max(0, Math.min(k, 4 - k, 1))) * 255);
  };
  return `rgb(${channel(5)}, ${channel(3)}, ${channel(1)})`;
}
