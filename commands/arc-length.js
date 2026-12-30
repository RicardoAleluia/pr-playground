export const description = 'Length of a circle arc: arc-length <radius> <degrees>';

export function run(args) {
  const [radius, degrees] = args.map(Number);
  if (args.length !== 2 || !(radius > 0) || !(degrees > 0 && degrees <= 360)) throw new Error('expected <radius> <degrees>');
  return String(Number(((degrees / 180) * Math.PI * radius).toFixed(4)));
}
