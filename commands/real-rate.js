export const description = 'Return after inflation: real-rate <yearly %> <inflation %>';

export function run(args) {
  const [rate, inflation] = args.map(Number);
  if (args.length !== 2 || !Number.isFinite(rate) || !(inflation > -100)) throw new Error('expected <yearly %> <inflation %>');
  return `${Number((((1 + rate / 100) / (1 + inflation / 100) - 1) * 100).toFixed(2))}%`;
}
