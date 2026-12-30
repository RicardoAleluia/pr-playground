export const description = 'Limit a number: clamp <min> <max> <value>';

export function run(args) {
  const [min, max, value] = args.map(Number);
  if (args.length !== 3 || [min, max, value].some(Number.isNaN) || min > max) {
    throw new Error('expected <min> <max> <value>');
  }
  return String(Math.min(max, Math.max(min, value)));
}
