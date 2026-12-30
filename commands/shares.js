export const description = 'Each number as a percentage of the total';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const values = parse(args);
  const total = values.reduce((sum, value) => sum + value, 0);
  if (!total) throw new Error('the numbers add up to zero');
  return values.map((value) => `${Number(((value / total) * 100).toFixed(2))}%`).join(' ');
}
