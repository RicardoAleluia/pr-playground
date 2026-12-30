export const description = 'Simple interest: interest <amount> <yearly %> <years>';

export function run(args) {
  const [amount, rate, years] = args.map(Number);
  if (args.length !== 3 || !(amount >= 0) || !(rate >= 0) || !(years >= 0)) throw new Error('expected <amount> <yearly %> <years>');
  return ((amount * rate * years) / 100).toFixed(2);
}
