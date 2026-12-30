export const description = 'Count, mean, median, smallest and largest number';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const values = parse(args).sort((a, b) => a - b);
  const middle = values.length / 2;
  const median = (values[Math.ceil(middle) - 1] + values[Math.floor(middle)]) / 2;
  const mean = Number((values.reduce((total, value) => total + value, 0) / values.length).toFixed(4));
  return `count: ${values.length}\nmean: ${mean}\nmedian: ${median}\nmin: ${values[0]}\nmax: ${values.at(-1)}`;
}
