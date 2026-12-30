export const description = 'Months to pay off a card: payoff-months <debt> <yearly %> <payment>';

export function run(args) {
  const [debt, yearly, payment] = args.map(Number);
  if (args.length !== 3 || !(debt > 0) || !(yearly >= 0) || !(payment > 0)) throw new Error('expected <debt> <yearly %> <monthly payment>');
  const rate = yearly / 1200;
  if (payment <= debt * rate) throw new Error('the payment does not cover the interest');
  const months = rate ? -Math.log(1 - (debt * rate) / payment) / Math.log(1 + rate) : debt / payment;
  return String(Math.ceil(Number(months.toFixed(9))));
}
