export const description = 'Volume of stock to dilute: dilution <stock> <target> <final volume>';

export function run(args) {
  const [stock, target, volume] = args.map(Number);
  if (args.length !== 3 || !(target > 0) || !(stock >= target) || !(volume > 0)) throw new Error('expected <stock> <target> <final volume>');
  return String(Number(((target * volume) / stock).toPrecision(6)));
}
