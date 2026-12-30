export const description = 'Population variance';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const values = parse(args);
  const mean = values.reduce((total, value) => total + value, 0) / values.length;
  return String(Number((values.reduce((total, value) => total + (value - mean) ** 2, 0) / values.length).toFixed(4)));
}
