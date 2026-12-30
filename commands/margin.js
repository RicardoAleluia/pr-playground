export const description = 'Profit margin: margin <cost> <price>';

export function run(args) {
  const [cost, price] = args.map(Number);
  if (args.length !== 2 || !(cost >= 0) || !(price > 0)) throw new Error('expected <cost> <price>');
  return `${Number((((price - cost) / price) * 100).toFixed(2))}%`;
}
