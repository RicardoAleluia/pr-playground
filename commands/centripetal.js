export const description = 'Centripetal force in newtons: centripetal <kg> <speed> <radius>';

export function run(args) {
  const [kg, speed, radius] = args.map(Number);
  if (args.length !== 3 || ![kg, speed, radius].every((value) => value > 0)) throw new Error('expected a positive <kg> <speed> <radius>');
  return String(Number(((kg * speed ** 2) / radius).toPrecision(6)));
}
