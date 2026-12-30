export const description = 'Evaluate a polynomial: poly <x> <coefficients, highest first>';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run([x, ...coefficients]) {
  const [at] = parse([x ?? 'x']);
  return String(parse(coefficients).reduce((total, value) => total * at + value, 0));
}
