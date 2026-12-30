export const description = 'Check whether numbers are in ascending order';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  return parse(args).every((value, index, values) => index === 0 || values[index - 1] <= value) ? 'yes' : 'no';
}
