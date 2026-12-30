export const description = 'Average of letter grades on the 4.0 scale';

const points = { 'A+': 4, A: 4, 'A-': 3.7, 'B+': 3.3, B: 3, 'B-': 2.7, 'C+': 2.3, C: 2, 'C-': 1.7, 'D+': 1.3, D: 1, F: 0 };

export function run(args) {
  const values = args.map((arg) => (Object.hasOwn(points, arg.toUpperCase()) ? points[arg.toUpperCase()] : NaN));
  if (!values.length || values.some(Number.isNaN)) throw new Error('expected grades such as A B+ C');
  return (values.reduce((total, value) => total + value, 0) / values.length).toFixed(2);
}
