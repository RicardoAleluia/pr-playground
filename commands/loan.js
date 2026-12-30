export const description = 'Monthly loan payment: loan <amount> <yearly %> <months>';

export function run(args) {
  const [amount, yearly, months] = args.map(Number);
  if (args.length !== 3 || !(amount > 0) || !(yearly >= 0) || !Number.isInteger(months) || months < 1) {
    throw new Error('expected <amount> <yearly %> <months>');
  }
  const rate = yearly / 1200;
  return (rate ? (amount * rate) / (1 - (1 + rate) ** -months) : amount / months).toFixed(2);
}
