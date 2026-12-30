export const description = 'Harmonic mean of positive numbers';

export function run(args) {
  const values = args.map(Number);
  if (!values.length || !values.every((value) => value > 0)) throw new Error('expected positive numbers');
  return String(Number((values.length / values.reduce((total, value) => total + 1 / value, 0)).toFixed(4)));
}
