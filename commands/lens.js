export const description = 'Image distance of a thin lens: lens <focal length> <object distance>';

export function run(args) {
  const [focal, distance] = args.map(Number);
  if (args.length !== 2 || !(focal > 0) || !(distance > 0)) throw new Error('expected <focal length> <object distance>');
  if (focal === distance) return 'no image';
  const image = (focal * distance) / (distance - focal);
  return `${Number(Math.abs(image).toPrecision(6))} ${image > 0 ? 'real' : 'virtual'}`;
}
