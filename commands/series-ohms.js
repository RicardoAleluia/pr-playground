export const description = 'Total resistance of resistors in series';

export function run(args) {
  const values = args.map(Number);
  if (!values.length || !values.every((value) => value > 0)) throw new Error('expected positive resistances');
  return String(Number(values.reduce((total, value) => total + value, 0).toPrecision(6)));
}
