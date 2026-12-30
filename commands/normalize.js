export const description = 'Rescale numbers to the range 0 to 1';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const values = parse(args);
  const low = Math.min(...values);
  const range = Math.max(...values) - low;
  if (!range) throw new Error('all the numbers are equal');
  return values.map((value) => Number(((value - low) / range).toFixed(4))).join(' ');
}
