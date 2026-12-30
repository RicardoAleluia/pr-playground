export const description = 'Area of a circle sector: sector-area <radius> <degrees>';

export function run(args) {
  const [radius, degrees] = args.map(Number);
  if (args.length !== 2 || !(radius > 0) || !(degrees > 0 && degrees <= 360)) throw new Error('expected <radius> <degrees>');
  return String(Number(((degrees / 360) * Math.PI * radius ** 2).toFixed(4)));
}
