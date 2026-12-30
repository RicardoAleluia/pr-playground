export const description = 'Resistance from colour bands: resistor-code brown black red';

const colors = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'grey', 'white'];

export function run(args) {
  const digits = args.map((arg) => colors.indexOf(arg.toLowerCase().replace('gray', 'grey')));
  if (digits.length < 3 || digits.length > 4 || digits.includes(-1)) throw new Error('expected 3 or 4 colour bands, without tolerance');
  const value = Number(digits.slice(0, -1).join('')) * 10 ** digits.at(-1);
  const [size, unit] = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k']].find(([least]) => value >= least) ?? [1, ''];
  return `${value / size}${unit}Ω`;
}
