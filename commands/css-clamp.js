export const description = 'Fluid CSS size: css-clamp <min px> <max px> [from width] [to width]';

export function run(args) {
  const [low, high, from = 320, to = 1280] = args.map(Number);
  if (args.length < 2 || !(low > 0) || !(high > low) || !(from > 0) || !(to > from)) throw new Error('expected <min px> <max px> [from width] [to width]');
  const slope = (high - low) / (to - from);
  const rem = (value) => `${Number((value / 16).toFixed(4))}rem`;
  return `clamp(${rem(low)}, ${rem(low - slope * from)} + ${Number((slope * 100).toFixed(4))}vw, ${rem(high)})`;
}
