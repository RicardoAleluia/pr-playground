export const description = 'Combined level of sound sources in decibels';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  return String(Number((10 * Math.log10(parse(args).reduce((total, level) => total + 10 ** (level / 10), 0))).toFixed(2)));
}
