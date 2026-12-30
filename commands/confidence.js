export const description = '95% confidence interval: confidence <mean> <deviation> <n>';

export function run(args) {
  const [mean, deviation, count] = args.map(Number);
  if (args.length !== 3 || !Number.isFinite(mean) || !(deviation >= 0) || !(count > 0)) throw new Error('expected <mean> <deviation> <n>');
  const margin = (1.96 * deviation) / Math.sqrt(count);
  return `${Number((mean - margin).toFixed(4))} to ${Number((mean + margin).toFixed(4))}`;
}
