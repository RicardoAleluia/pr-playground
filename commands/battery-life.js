export const description = 'Hours a battery lasts: battery-life <mAh> <mA>';

export function run(args) {
  const [capacity, current] = args.map(Number);
  if (args.length !== 2 || ![capacity, current].every((value) => value > 0)) throw new Error('expected a positive <capacity> <current>');
  return String(Number((capacity / current).toPrecision(6)));
}
