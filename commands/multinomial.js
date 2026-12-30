export const description = 'Orderings of items with repeats, from the group sizes';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run(args) {
  const sizes = args.map(parse);
  if (!sizes.length || sizes.reduce((total, size) => total + size, 0) > 5000) throw new Error('expected group sizes that add up to 5000 or less');
  let [result, placed] = [1n, 0];
  for (const size of sizes) {
    for (let step = 1; step <= size; step += 1) {
      placed += 1;
      result = (result * BigInt(placed)) / BigInt(step);
    }
  }
  return String(result);
}
