export const description = 'Longest increasing subsequence of numbers';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const values = parse(args);
  const best = [];
  for (const value of values) {
    const shorter = best.filter((series) => series.at(-1) < value);
    best.push([...shorter.reduce((top, series) => (series.length > top.length ? series : top), []), value]);
  }
  return best.reduce((top, series) => (series.length > top.length ? series : top)).join(' ');
}
