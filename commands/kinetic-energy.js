export const description = 'Kinetic energy in joules: kinetic-energy <kg> <speed>';

export function run(args) {
  const [kg, speed] = args.map(Number);
  if (args.length !== 2 || ![kg, speed].every((value) => value > 0)) throw new Error('expected a positive <kg> <speed>');
  return String(Number((0.5 * kg * speed ** 2).toPrecision(6)));
}
