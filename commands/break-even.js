export const description = 'Units to sell to cover costs: break-even <fixed> <price> <unit cost>';

export function run(args) {
  const [fixed, price, cost] = args.map(Number);
  if (args.length !== 3 || !(fixed >= 0) || !(cost >= 0) || !(price > cost)) {
    throw new Error('expected <fixed costs> <price> <unit cost>, with a price above the cost');
  }
  return String(Math.ceil(Number((fixed / (price - cost)).toFixed(9))));
}
