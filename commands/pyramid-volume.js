export const description = 'Volume of a pyramid: pyramid-volume <length> <width> <height>';

export function run(args) {
  const [length, width, height] = args.map(Number);
  if (args.length !== 3 || ![length, width, height].every((value) => value > 0)) throw new Error('expected a positive <length> <width> <height>');
  return String(Number(((length * width * height) / 3).toPrecision(6)));
}
