export const description = 'Total interest of a loan: loan-cost <amount> <yearly %> <months>';

export function run(args) {
  const [amount, yearly, months] = args.map(Number);
  if (args.length !== 3 || !(amount > 0) || !(yearly >= 0) || !Number.isInteger(months) || months < 1) throw new Error('expected <amount> <yearly %> <months>');
  const rate = yearly / 1200;
  return (rate ? (amount * rate * months) / (1 - (1 + rate) ** -months) - amount : 0).toFixed(2);
}
