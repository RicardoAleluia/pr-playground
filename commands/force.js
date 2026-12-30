export const description = 'Force in newtons: force <kg> <acceleration>';

export function run(args) {
  const [kg, acceleration] = args.map(Number);
  if (args.length !== 2 || ![kg, acceleration].every((value) => value > 0)) throw new Error('expected a positive <kg> <acceleration>');
  return String(Number((kg * acceleration).toPrecision(6)));
}
