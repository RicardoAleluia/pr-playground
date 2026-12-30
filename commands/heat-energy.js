export const description = 'Joules to heat water: heat-energy <kilograms> <degrees>';

export function run(args) {
  const [mass, degrees] = args.map(Number);
  if (args.length !== 2 || !(mass > 0) || !(degrees > 0)) throw new Error('expected <kilograms> <degrees>');
  return String(Number((mass * 4186 * degrees).toFixed(2)));
}
