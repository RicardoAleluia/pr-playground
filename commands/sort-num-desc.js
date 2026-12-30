export const description = 'Sort numbers from largest to smallest';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  return parse(args).sort((a, b) => b - a).join(' ');
}
