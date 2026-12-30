export const description = 'Median absolute deviation';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const median = (values) => {
    const sorted = values.toSorted((a, b) => a - b);
    const middle = sorted.length / 2;
    return (sorted[Math.ceil(middle) - 1] + sorted[Math.floor(middle)]) / 2;
  };
  const values = parse(args);
  const center = median(values);
  return String(Number(median(values.map((value) => Math.abs(value - center))).toFixed(4)));
}
