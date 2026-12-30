export const description = 'Density from mass and volume: density <mass> <volume>';

export function run(args) {
  const [mass, volume] = args.map(Number);
  if (args.length !== 2 || ![mass, volume].every((value) => value > 0)) throw new Error('expected a positive <mass> <volume>');
  return String(Number((mass / volume).toPrecision(6)));
}
