export const description = 'Differentiate a polynomial, highest power first';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const values = parse(args);
  const degree = values.length - 1;
  return values.slice(0, -1).map((value, index) => value * (degree - index)).join(' ') || '0';
}
