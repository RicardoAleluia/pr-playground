export const description = 'Total resistance of resistors in parallel';

export function run(args) {
  const values = args.map(Number);
  if (!values.length || !values.every((value) => value > 0)) throw new Error('expected positive resistances');
  return String(Number((1 / values.reduce((total, value) => total + 1 / value, 0)).toPrecision(6)));
}
