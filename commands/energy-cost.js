export const description = 'Cost of running a device: energy-cost <watts> <hours> <price per kWh>';

export function run(args) {
  const [watts, hours, price] = args.map(Number);
  if (args.length !== 3 || ![watts, hours, price].every((value) => value >= 0)) throw new Error('expected <watts> <hours> <price>');
  return ((watts / 1000) * hours * price).toFixed(2);
}
