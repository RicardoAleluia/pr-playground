export const description = 'Percentage of a number: percent-of <percent> <number>';

export function run(args) {
  const [percent, value] = args.map(Number);
  if (args.length !== 2 || !Number.isFinite(percent) || !Number.isFinite(value)) throw new Error('expected <percent> <number>');
  return String(Number(((percent * value) / 100).toFixed(10)));
}
