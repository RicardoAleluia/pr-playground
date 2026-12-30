export const description = 'Mean absolute deviation';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const values = parse(args);
  const mean = values.reduce((total, value) => total + value, 0) / values.length;
  return String(Number((values.reduce((total, value) => total + Math.abs(value - mean), 0) / values.length).toFixed(4)));
}
