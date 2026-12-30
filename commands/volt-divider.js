export const description = 'Output of a voltage divider: volt-divider <volts> <r1> <r2>';

export function run(args) {
  const [volts, r1, r2] = args.map(Number);
  if (args.length !== 3 || ![volts, r1, r2].every((value) => value > 0)) throw new Error('expected a positive <volts> <r1> <r2>');
  return String(Number(((volts * r2) / (r1 + r2)).toPrecision(6)));
}
