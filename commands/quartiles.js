export const description = 'First, second and third quartiles';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run(args) {
  const values = parse(args).sort((a, b) => a - b);
  return [0.25, 0.5, 0.75].map((share) => {
    const position = share * (values.length - 1);
    const [low, high] = [values[Math.floor(position)], values[Math.ceil(position)]];
    return Number((low + (high - low) * (position % 1)).toFixed(4));
  }).join(' ');
}
