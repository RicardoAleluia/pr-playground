export const description = 'Rescale: map-range <value> <min> <max> <new min> <new max>';

export function run(args) {
  const [value, low, high, newLow, newHigh] = args.map(Number);
  if (args.length !== 5 || !args.map(Number).every(Number.isFinite)) throw new Error('expected five numbers');
  if (low === high) throw new Error('the first range is empty');
  return String(Number((newLow + ((value - low) / (high - low)) * (newHigh - newLow)).toFixed(10)));
}
