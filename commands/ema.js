export const description = 'Exponential moving average: ema <period> <numbers>';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run([period, ...args]) {
  const size = Number(period);
  if (!Number.isInteger(size) || size < 1) throw new Error('expected <period> <numbers>');
  const values = parse(args);
  const weight = 2 / (size + 1);
  let average = values[0];
  return values.map((value) => {
    average += (value - average) * weight;
    return Number(average.toFixed(4));
  }).join(' ');
}
