export const description = 'Volume of a cone: cone-volume <radius> <height>';

export function run(args) {
  const [radius, height] = args.map(Number);
  if (args.length !== 2 || !(radius > 0) || !(height > 0)) throw new Error('expected a positive <radius> <height>');
  return String(Number(((Math.PI * radius ** 2 * height) / 3).toFixed(4)));
}
