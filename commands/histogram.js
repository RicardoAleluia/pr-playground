export const description = 'Histogram of numbers: histogram <bins> <numbers>';

const parse = (args) => {
  const values = args.map(Number);
  if (!values.length || !values.every(Number.isFinite)) throw new Error('expected one or more numbers');
  return values;
};

export function run([input, ...args]) {
  const bins = Number(input);
  if (!Number.isInteger(bins) || bins < 1 || bins > 50) throw new Error('expected 1 to 50 bins');
  const values = parse(args);
  const low = Math.min(...values);
  const width = (Math.max(...values) - low) / bins || 1;
  const counts = Array(bins).fill(0);
  for (const value of values) counts[Math.min(bins - 1, Math.floor((value - low) / width))] += 1;
  return counts.map((count, index) => `${Number((low + index * width).toFixed(2))}: ${'#'.repeat(count)}`).join('\n');
}
