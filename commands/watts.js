export const description = 'Electrical power in watts: watts <volts> <amps>';

export function run(args) {
  const [volts, amps] = args.map(Number);
  if (args.length !== 2 || ![volts, amps].every((value) => value > 0)) throw new Error('expected a positive <volts> <amps>');
  return String(Number((volts * amps).toPrecision(6)));
}
