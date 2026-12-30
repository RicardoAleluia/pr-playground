export const description = 'Loan you can afford: max-loan <monthly payment> <yearly %> <months>';

export function run(args) {
  const [payment, yearly, months] = args.map(Number);
  if (args.length !== 3 || !(payment > 0) || !(yearly >= 0) || !Number.isInteger(months) || months < 1) throw new Error('expected <monthly payment> <yearly %> <months>');
  const rate = yearly / 1200;
  return (rate ? (payment * (1 - (1 + rate) ** -months)) / rate : payment * months).toFixed(2);
}
