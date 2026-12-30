export const description = 'Dividend yield: dividend-yield <yearly dividend> <share price>';

export function run(args) {
  const [dividend, price] = args.map(Number);
  if (args.length !== 2 || !(dividend >= 0) || !(price > 0)) throw new Error('expected <yearly dividend> <share price>');
  return `${Number(((dividend / price) * 100).toFixed(2))}%`;
}
