export const description = 'Subtract the other numbers from the first';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

const round = (value) => String(Number(value.toFixed(4)));

export function run(args) {
  return round(parse(args).reduce((total, value) => total - value));
}
