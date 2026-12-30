export const description = 'Time to charge a car: charge-time <battery kWh> <charger kW> <from %> <to %>';

export function run(args) {
  const [battery, power, from, to] = args.map(Number);
  if (args.length !== 4 || !(battery > 0) || !(power > 0) || !(from >= 0) || !(to > from && to <= 100)) throw new Error('expected <battery kWh> <charger kW> <from %> <to %>');
  const minutes = Math.round((((battery * (to - from)) / 100) / power) * 60);
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}
