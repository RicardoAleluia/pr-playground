export const description = 'Effective yearly rate: effective-rate <yearly %> <times per year>';

export function run(args) {
  const [rate, times] = args.map(Number);
  if (args.length !== 2 || !(rate >= 0) || !Number.isInteger(times) || times < 1) throw new Error('expected <yearly %> <times per year>');
  return `${Number((((1 + rate / 100 / times) ** times - 1) * 100).toFixed(4))}%`;
}
