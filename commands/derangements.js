export const description = 'Count the orderings of n items with none in its own place';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([input]) {
  const count = parse(input);
  if (count > 1000) throw new Error('expected a number up to 1000');
  let result = 1n;
  for (let n = 1; n <= count; n += 1) result = result * BigInt(n) + (n % 2 ? -1n : 1n);
  return String(result);
}
