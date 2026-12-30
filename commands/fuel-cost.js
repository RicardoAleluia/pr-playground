export const description = 'Trip fuel cost: fuel-cost <km> <litres per 100 km> <price>';

export function run(args) {
  const values = args.map(Number);
  if (values.length !== 3 || !values.every((value) => value >= 0)) throw new Error('expected <km> <litres per 100 km> <price per litre>');
  const [distance, rate, price] = values;
  return ((distance / 100) * rate * price).toFixed(2);
}
