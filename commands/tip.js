export const description = 'Tip and total of a bill: tip <bill> <percent>';

export function run(args) {
  const [bill, percent] = args.map(Number);
  if (args.length !== 2 || !(bill >= 0) || !(percent >= 0)) throw new Error('expected <bill> <percent>');
  const tip = Math.round(bill * percent) / 100;
  return `tip: ${tip.toFixed(2)}\ntotal: ${(bill + tip).toFixed(2)}`;
}
