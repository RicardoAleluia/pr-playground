export const description = 'Price without VAT: net-price <gross price> <rate>';

export function run(args) {
  const [price, rate] = args.map(Number);
  if (args.length !== 2 || !Number.isFinite(price) || !(rate >= 0)) throw new Error('expected <gross price> <rate>');
  return (price / (1 + rate / 100)).toFixed(2);
}
