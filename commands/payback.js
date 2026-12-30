export const description = 'Years to recover a cost: payback <cost> <yearly income>';

export function run(args) {
  const [cost, income] = args.map(Number);
  if (args.length !== 2 || ![cost, income].every((value) => value > 0)) throw new Error('expected a positive <cost> <income>');
  return String(Number((cost / income).toPrecision(6)));
}
