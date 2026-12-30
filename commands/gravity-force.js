export const description = 'Newtons of attraction between two masses: gravity-force <kg> <kg2> <metres>';

export function run(args) {
  const [kg, kg2, metres] = args.map(Number);
  if (args.length !== 3 || ![kg, kg2, metres].every((value) => value > 0)) throw new Error('expected a positive <kg> <kg2> <metres>');
  return String(Number(((6.6743e-11 * kg * kg2) / metres ** 2).toPrecision(6)));
}
