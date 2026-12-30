export const description = 'Difference between the largest and smallest number';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || values.some(Number.isNaN)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const values = parse(args);
  return String(Math.max(...values) - Math.min(...values));
}
