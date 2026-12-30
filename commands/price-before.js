export const description = 'Price before a discount: price-before <price> <percent off>';

export function run(args) {
  const [price, percent] = args.map(Number);
  if (args.length !== 2 || !(price >= 0) || !(percent >= 0 && percent < 100)) throw new Error('expected <price> <percent off>');
  return (price / (1 - percent / 100)).toFixed(2);
}
