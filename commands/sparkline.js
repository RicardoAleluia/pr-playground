export const description = 'Draw numbers as a tiny inline chart';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

const bars = [...'▁▂▃▄▅▆▇█'];

export function run(args) {
  const values = parse(args);
  const low = Math.min(...values);
  const range = Math.max(...values) - low || 1;
  return values.map((value) => bars[Math.round(((value - low) / range) * 7)]).join('');
}
