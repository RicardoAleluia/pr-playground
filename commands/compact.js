export const description = 'Shorten a number: 1500 becomes 1.5K';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return value;
};

export function run([input]) {
  const value = parse(input);
  const size = Math.abs(value);
  const [limit, unit] = [[1e12, 'T'], [1e9, 'B'], [1e6, 'M'], [1e3, 'K']].find(([least]) => size >= least) ?? [1, ''];
  return `${Number((value / limit).toFixed(1))}${unit}`;
}
