export const description = 'Midpoint of the smallest and largest number';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const values = parse(args);
  return String((Math.min(...values) + Math.max(...values)) / 2);
}
