export const description = 'First n lines of a loan plan: amortization <amount> <yearly %> <months> [n]';

export function run(args) {
  const [amount, yearly, months, lines = 12] = args.map(Number);
  if (args.length < 3 || !(amount > 0) || !(yearly >= 0) || !(months >= 1) || !Number.isInteger(months) || !(lines >= 1)) {
    throw new Error('expected <amount> <yearly %> <months> [lines]');
  }
  const rate = yearly / 1200;
  const payment = rate ? (amount * rate) / (1 - (1 + rate) ** -months) : amount / months;
  let left = amount;
  return Array.from({ length: Math.min(months, Math.floor(lines)) }, (_, index) => {
    const interest = left * rate;
    left = Math.max(0, left - (payment - interest));
    return `${index + 1}: interest ${interest.toFixed(2)}, capital ${(payment - interest).toFixed(2)}, left ${left.toFixed(2)}`;
  }).join('\n');
}
