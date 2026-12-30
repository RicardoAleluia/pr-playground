export const description = 'Root mean square of numbers';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const values = parse(args);
  return String(Number(Math.sqrt(values.reduce((total, value) => total + value * value, 0) / values.length).toFixed(4)));
}
