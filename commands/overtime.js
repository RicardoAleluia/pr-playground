export const description = 'Weekly pay with overtime: overtime <hours> <rate> [limit] [multiplier]';

export function run(args) {
  const [hours, rate, limit = 40, multiplier = 1.5] = args.map(Number);
  if (args.length < 2 || !(hours >= 0) || !(rate >= 0) || !(limit >= 0) || !(multiplier >= 1)) throw new Error('expected <hours> <rate> [limit] [multiplier]');
  return (Math.min(hours, limit) * rate + Math.max(0, hours - limit) * rate * multiplier).toFixed(2);
}
