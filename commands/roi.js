export const description = 'Return on investment: roi <cost> <final value>';

export function run(args) {
  const [cost, value] = args.map(Number);
  if (args.length !== 2 || !(cost > 0) || !Number.isFinite(value)) throw new Error('expected <cost> <final value>');
  return `${Number((((value - cost) / cost) * 100).toFixed(2))}%`;
}
