export const description = 'Internal rate of return of yearly cash flows, starting today';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const flows = parse(args);
  const value = (rate) => flows.reduce((total, flow, year) => total + flow / (1 + rate) ** year, 0);
  let [low, high] = [-0.99, 10];
  if (value(low) * value(high) >= 0) throw new Error('no single rate from -99% to 1000%');
  for (let step = 0; step < 200; step += 1) {
    const middle = (low + high) / 2;
    if (value(low) * value(middle) <= 0) high = middle;
    else low = middle;
  }
  return `${Number((low * 100).toFixed(2))}%`;
}
