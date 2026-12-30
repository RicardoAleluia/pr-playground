export const description = 'Height of the normal curve: normal-pdf <x> [mean] [deviation]';

export function run(args) {
  const [x, mean = 0, deviation = 1] = args.map(Number);
  if (!args.length || !Number.isFinite(x) || !Number.isFinite(mean) || !(deviation > 0)) throw new Error('expected <x> [mean] [deviation]');
  return String(Number((Math.exp(-(((x - mean) / deviation) ** 2) / 2) / (deviation * Math.sqrt(2 * Math.PI))).toFixed(6)));
}
