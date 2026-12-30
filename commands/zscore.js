export const description = 'Standard score: zscore <value> <mean> <deviation>';

export function run(args) {
  const [value, mean, deviation] = args.map(Number);
  if (args.length !== 3 || !Number.isFinite(value) || !Number.isFinite(mean) || !(deviation > 0)) {
    throw new Error('expected <value> <mean> <deviation>');
  }
  return String(Number(((value - mean) / deviation).toFixed(4)));
}
