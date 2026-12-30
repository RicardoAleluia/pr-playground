export const description = 'Running product of numbers';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  let total = 1;
  return parse(args).map((value) => {
    total *= value;
    return Number(total.toPrecision(12));
  }).join(' ');
}
