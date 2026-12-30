export const description = 'Round to a multiple: round-to <step> <number>';

export function run(args) {
  const [step, value] = args.map(Number);
  if (args.length !== 2 || !(step > 0) || !Number.isFinite(value)) throw new Error('expected <step> <number>');
  return String(Number((Math.round(value / step) * step).toFixed(10)));
}
