export const description = 'Escape speed in km/s: escape-speed <mass in kg> <radius in km>';

export function run(args) {
  const [mass, radius] = args.map(Number);
  if (args.length !== 2 || !(mass > 0) || !(radius > 0)) throw new Error('expected <mass in kg> <radius in km>');
  return String(Number((Math.sqrt((2 * 6.6743e-11 * mass) / (radius * 1000)) / 1000).toFixed(2)));
}
