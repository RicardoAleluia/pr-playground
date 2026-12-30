export const description = 'Coefficient of variation as a percentage';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const values = parse(args);
  const mean = values.reduce((total, value) => total + value, 0) / values.length;
  if (!mean) throw new Error('the mean is zero');
  const variance = values.reduce((total, value) => total + (value - mean) ** 2, 0) / values.length;
  return `${Number(((Math.sqrt(variance) / Math.abs(mean)) * 100).toFixed(2))}%`;
}
