export const description = 'Expected value from value:chance pairs';

export function run(args) {
  const pairs = args.map((arg) => arg.split(':').map(Number));
  if (!pairs.length || !pairs.every((pair) => pair.length === 2 && Number.isFinite(pair[0]) && pair[1] >= 0)) throw new Error('expected pairs such as 10:0.2 0:0.8');
  if (Math.abs(pairs.reduce((total, pair) => total + pair[1], 0) - 1) > 1e-6) throw new Error('the chances must add up to 1');
  return String(Number(pairs.reduce((total, [value, chance]) => total + value * chance, 0).toFixed(6)));
}
