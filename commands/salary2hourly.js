export const description = 'Hourly pay: salary2hourly <yearly salary> [hours per week]';

export function run(args) {
  const [salary, hours = 40] = args.map(Number);
  if (!args.length || !(salary >= 0) || !(hours > 0 && hours <= 168)) throw new Error('expected <yearly salary> [hours per week]');
  return (salary / 52 / hours).toFixed(2);
}
