export const description = 'Savings after monthly deposits: savings <deposit> <yearly %> <months>';

export function run(args) {
  const [deposit, yearly, months] = args.map(Number);
  if (args.length !== 3 || !(deposit > 0) || !(yearly >= 0) || !Number.isInteger(months) || months < 1) {
    throw new Error('expected <deposit> <yearly %> <months>');
  }
  const rate = yearly / 1200;
  return (rate ? (deposit * ((1 + rate) ** months - 1)) / rate : deposit * months).toFixed(2);
}
