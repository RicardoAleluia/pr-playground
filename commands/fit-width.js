export const description = 'Height that keeps the proportions: fit-width <width> <height> <new width>';

export function run(args) {
  const [width, height, target] = args.map(Number);
  if (args.length !== 3 || ![width, height, target].every((value) => value > 0)) throw new Error('expected <width> <height> <new width>');
  return String(Math.round((height * target) / width));
}
