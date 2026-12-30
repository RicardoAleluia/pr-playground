export const description = 'Price after inflation: inflation <price> <yearly %> <years>';

export function run(args) {
  const [price, rate, years] = args.map(Number);
  if (args.length !== 3 || !(price >= 0) || !(rate > -100) || !Number.isFinite(years)) {
    throw new Error('expected <price> <yearly %> <years>');
  }
  return (price * (1 + rate / 100) ** years).toFixed(2);
}
