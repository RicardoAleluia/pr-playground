export const description = 'Weighted average of value:weight pairs';

export function run(args) {
  const pairs = args.map((arg) => arg.split(':').map(Number));
  if (!pairs.length || !pairs.every((pair) => pair.length === 2 && pair.every(Number.isFinite) && pair[1] >= 0)) {
    throw new Error('expected pairs such as 15:2 18:1');
  }
  const weight = pairs.reduce((total, pair) => total + pair[1], 0);
  if (!weight) throw new Error('the weights add up to zero');
  return String(Number((pairs.reduce((total, [value, share]) => total + value * share, 0) / weight).toFixed(4)));
}
