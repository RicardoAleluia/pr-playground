export const description = 'Sum 1 + 1/2 + ... + 1/n';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const count = parse(input);
  if (count > 10_000_000) throw new Error('expected a number up to 10000000');
  let total = 0;
  for (let value = count; value > 0; value -= 1) total += 1 / value;
  return String(Number(total.toFixed(10)));
}
