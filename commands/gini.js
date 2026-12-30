export const description = 'Gini coefficient of incomes';

export function run(args) {
  const values = args.map(Number).sort((a, b) => a - b);
  const total = values.reduce((sum, value) => sum + value, 0);
  if (!values.every((value) => value >= 0) || !total) throw new Error('expected positive numbers');
  const weighted = values.reduce((sum, value, index) => sum + value * (2 * (index + 1) - values.length - 1), 0);
  return String(Number((weighted / (values.length * total)).toFixed(4)));
}
