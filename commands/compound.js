export const description = 'Compound interest: compound <amount> <yearly %> <years> [per year]';

export function run(args) {
  const [amount, rate, years, times = 1] = args.map(Number);
  if (args.length < 3 || !(amount >= 0) || !(rate >= 0) || !(years >= 0) || !Number.isInteger(times) || times < 1) {
    throw new Error('expected <amount> <yearly %> <years> [times per year]');
  }
  return (amount * (1 + rate / 100 / times) ** (times * years)).toFixed(2);
}
