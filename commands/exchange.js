export const description = 'Convert money at a given rate: exchange <amount> <rate> [fee %]';

export function run(args) {
  const [amount, rate, fee = 0] = args.map(Number);
  if (args.length < 2 || !(amount >= 0) || !(rate > 0) || !(fee >= 0 && fee < 100)) throw new Error('expected <amount> <rate> [fee %]');
  return (amount * rate * (1 - fee / 100)).toFixed(2);
}
