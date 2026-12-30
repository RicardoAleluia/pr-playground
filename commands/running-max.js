export const description = 'Largest number so far at each position';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  let largest = -Infinity;
  return parse(args).map((value) => {
    largest = Math.max(largest, value);
    return largest;
  }).join(' ');
}
