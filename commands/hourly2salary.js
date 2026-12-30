export const description = 'Yearly pay: hourly2salary <hourly rate> [hours per week]';

export function run(args) {
  const [rate, hours = 40] = args.map(Number);
  if (!args.length || !(rate >= 0) || !(hours > 0 && hours <= 168)) throw new Error('expected <hourly rate> [hours per week]');
  return (rate * hours * 52).toFixed(2);
}
