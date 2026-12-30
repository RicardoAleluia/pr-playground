export const description = 'Average of numbers';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || values.some(Number.isNaN)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const values = parse(args);
  return String(values.reduce((total, value) => total + value, 0) / values.length);
}
