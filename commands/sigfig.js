export const description = 'Round to significant figures: sigfig <figures> <number>';

export function run(args) {
  const [figures, value] = args.map(Number);
  if (args.length !== 2 || !Number.isInteger(figures) || figures < 1 || figures > 21 || !Number.isFinite(value)) {
    throw new Error('expected <figures> <number>');
  }
  return String(Number(value.toPrecision(figures)));
}
