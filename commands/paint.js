export const description = 'Litres of paint for a wall: paint <square metres> <coats> <m² per litre>';

export function run(args) {
  const [area, coats, coverage] = args.map(Number);
  if (args.length !== 3 || ![area, coats, coverage].every((value) => value > 0)) throw new Error('expected a positive <area> <coats> <coverage>');
  return String(Number(((area * coats) / coverage).toPrecision(6)));
}
