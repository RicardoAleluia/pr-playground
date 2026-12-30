export const description = 'Standard score of every number';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const values = parse(args);
  const mean = values.reduce((total, value) => total + value, 0) / values.length;
  const deviation = Math.sqrt(values.reduce((total, value) => total + (value - mean) ** 2, 0) / values.length);
  if (!deviation) throw new Error('the numbers are all equal');
  return values.map((value) => Number(((value - mean) / deviation).toFixed(4))).join(' ');
}
