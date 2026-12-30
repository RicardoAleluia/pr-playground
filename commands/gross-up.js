export const description = 'Amount to charge so that you receive a sum: gross-up <net> <fee %> [fixed fee]';

export function run(args) {
  const [net, percent, fixed = 0] = args.map(Number);
  if (args.length < 2 || !(net >= 0) || !(percent >= 0 && percent < 100) || !(fixed >= 0)) throw new Error('expected <net> <fee %> [fixed fee]');
  return ((net + fixed) / (1 - percent / 100)).toFixed(2);
}
