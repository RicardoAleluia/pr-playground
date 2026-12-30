export const description = 'Pressure in pascals: pressure <newtons> <area>';

export function run(args) {
  const [newtons, area] = args.map(Number);
  if (args.length !== 2 || ![newtons, area].every((value) => value > 0)) throw new Error('expected a positive <newtons> <area>');
  return String(Number((newtons / area).toPrecision(6)));
}
