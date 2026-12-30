export const description = 'Price after a discount: discount <price> <percent>';

export function run(args) {
  const [price, percent] = args.map(Number);
  if (args.length !== 2 || Number.isNaN(price) || !(percent >= 0 && percent <= 100)) {
    throw new Error('expected <price> <percent>');
  }
  return (price * (1 - percent / 100)).toFixed(2);
}
