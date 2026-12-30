export const description = 'Amount left after some time: half-life <amount> <halflife> <time>';

export function run(args) {
  const [amount, halflife, time] = args.map(Number);
  if (args.length !== 3 || ![amount, halflife, time].every((value) => value > 0)) throw new Error('expected a positive <amount> <halflife> <time>');
  return String(Number((amount * 0.5 ** (time / halflife)).toPrecision(6)));
}
