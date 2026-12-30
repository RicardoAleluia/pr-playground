export const description = 'Discount from two prices: percent-off <old price> <new price>';

export function run(args) {
  const [before, after] = args.map(Number);
  if (args.length !== 2 || !(before > 0) || !(after >= 0) || after > before) throw new Error('expected <old price> <new price>');
  return `${Number((((before - after) / before) * 100).toFixed(2))}%`;
}
