export const description = 'Value today: present-value <future amount> <yearly %> <years>';

export function run(args) {
  const [amount, rate, years] = args.map(Number);
  if (args.length !== 3 || ![amount, rate, years].every((value) => value >= 0)) throw new Error('expected <amount> <rate> <years>');
  return (amount / (1 + rate / 100) ** years).toFixed(2);
}
