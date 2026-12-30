export const description = 'Print the nth Fibonacci number, up to 10000';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([input]) {
  const count = parse(input);
  if (count > 10_000) throw new Error('expected a position up to 10000');
  let [current, next] = [0n, 1n];
  for (let step = 0; step < count; step += 1) [current, next] = [next, current + next];
  return String(current);
}
