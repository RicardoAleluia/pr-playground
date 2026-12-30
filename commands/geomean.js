export const description = 'Geometric mean of positive numbers';

export function run(args) {
  const values = args.map(Number);
  if (!values.length || !values.every((value) => value > 0)) throw new Error('expected positive numbers');
  return String(Number(Math.exp(values.reduce((total, value) => total + Math.log(value), 0) / values.length).toFixed(4)));
}
