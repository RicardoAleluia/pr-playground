export const description = 'Square root of the sum of squares';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  return String(Math.hypot(...parse(args)));
}
