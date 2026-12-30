export const description = 'List numbers far outside the interquartile range';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const values = parse(args).sort((a, b) => a - b);
  const [first, third] = [0.25, 0.75].map((share) => {
    const position = share * (values.length - 1);
    const [low, high] = [values[Math.floor(position)], values[Math.ceil(position)]];
    return low + (high - low) * (position % 1);
  });
  const margin = 1.5 * (third - first);
  return values.filter((value) => value < first - margin || value > third + margin).join(' ') || 'none';
}
