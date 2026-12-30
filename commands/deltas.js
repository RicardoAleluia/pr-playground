export const description = 'Differences between consecutive numbers';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const values = parse(args);
  if (values.length < 2) throw new Error('expected at least two numbers');
  return values.slice(1).map((value, index) => Number((value - values[index]).toFixed(10))).join(' ');
}
