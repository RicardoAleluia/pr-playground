export const description = 'Net present value: npv <rate %> <cash flows, starting today>';

export function run([input, ...args]) {
  const rate = Number(input);
  const flows = args.map(Number);
  if (!(rate > -100) || !flows.length || !flows.every(Number.isFinite)) throw new Error('expected <rate %> <cash flows>');
  const value = flows.reduce((total, flow, year) => total + flow / (1 + rate / 100) ** year, 0);
  return (Math.round(value * 100) / 100 + 0).toFixed(2);
}
