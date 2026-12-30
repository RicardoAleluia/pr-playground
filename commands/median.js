export const description = 'Median of numbers';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || values.some(Number.isNaN)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const values = parse(args).sort((a, b) => a - b);
  const middle = Math.floor(values.length / 2);
  return String(values.length % 2 ? values[middle] : (values[middle - 1] + values[middle]) / 2);
}
