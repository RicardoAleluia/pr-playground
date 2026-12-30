export const description = 'Trip cost of an electric car: ev-cost <km> <kWh per 100 km> <price per kWh>';

export function run(args) {
  const [distance, rate, price] = args.map(Number);
  if (args.length !== 3 || ![distance, rate, price].every((value) => value >= 0)) throw new Error('expected <distance> <rate> <price>');
  return ((distance / 100) * rate * price).toFixed(2);
}
