export const description = 'Potential energy in joules near the ground: potential-nrg <kg> <metres>';

export function run(args) {
  const [kg, metres] = args.map(Number);
  if (args.length !== 2 || ![kg, metres].every((value) => value > 0)) throw new Error('expected a positive <kg> <metres>');
  return String(Number((kg * 9.80665 * metres).toPrecision(6)));
}
