export const description = 'Population skewness of numbers';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const values = parse(args);
  const mean = values.reduce((total, value) => total + value, 0) / values.length;
  const moment = (power) => values.reduce((total, value) => total + (value - mean) ** power, 0) / values.length;
  if (!moment(2)) throw new Error('the numbers are all equal');
  return String(Number((moment(3) / moment(2) ** 1.5).toFixed(4)));
}
