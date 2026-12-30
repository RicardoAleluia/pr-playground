export const description = 'Momentum in kg m/s: momentum <kg> <speed>';

export function run(args) {
  const [kg, speed] = args.map(Number);
  if (args.length !== 2 || ![kg, speed].every((value) => value > 0)) throw new Error('expected a positive <kg> <speed>');
  return String(Number((kg * speed).toPrecision(6)));
}
