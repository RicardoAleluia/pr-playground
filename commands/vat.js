export const description = 'Price with VAT added: vat <price> <rate>';

export function run(args) {
  const [price, rate] = args.map(Number);
  if (args.length !== 2 || Number.isNaN(price) || !(rate >= 0)) throw new Error('expected <price> <rate>');
  return (price * (1 + rate / 100)).toFixed(2);
}
