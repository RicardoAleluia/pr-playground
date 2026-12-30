export const description = 'Litres of rain on a roof: rain-volume <square metres> <millimetres>';

export function run(args) {
  const [area, rain] = args.map(Number);
  if (args.length !== 2 || ![area, rain].every((value) => value > 0)) throw new Error('expected a positive <area> <rain>');
  return String(Number((area * rain).toPrecision(6)));
}
