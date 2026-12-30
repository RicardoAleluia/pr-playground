export const description = 'Running total of numbers';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  let total = 0;
  return parse(args).map((value) => {
    total += value;
    return Number(total.toFixed(10));
  }).join(' ');
}
