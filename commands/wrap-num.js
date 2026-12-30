export const description = 'Wrap into a range: wrap-num <min> <max> <value>';

export function run(args) {
  const [low, high, value] = args.map(Number);
  if (args.length !== 3 || !(high > low) || !Number.isFinite(value)) throw new Error('expected <min> <max> <value>');
  const size = high - low;
  return String(((((value - low) % size) + size) % size) + low);
}
