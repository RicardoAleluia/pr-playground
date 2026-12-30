export const description = 'Percentile of numbers: percentile <0-100> <numbers>';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run([rank, ...args]) {
  const percent = Number(rank);
  if (!rank?.trim() || !(percent >= 0 && percent <= 100)) throw new Error('expected a percentile from 0 to 100');
  const values = parse(args).sort((a, b) => a - b);
  const position = (percent / 100) * (values.length - 1);
  const [low, high] = [values[Math.floor(position)], values[Math.ceil(position)]];
  return String(Number((low + (high - low) * (position % 1)).toFixed(4)));
}
