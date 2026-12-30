export const description = 'Average without the smallest and largest number';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const values = parse(args).sort((a, b) => a - b).slice(1, -1);
  if (!values.length) throw new Error('expected at least three numbers');
  return String(Number((values.reduce((total, value) => total + value, 0) / values.length).toFixed(4)));
}
