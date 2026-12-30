export const description = 'Steps a number takes to reach 1 in the Collatz problem';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  let value = BigInt(parse(input));
  let steps = 0;
  while (value !== 1n) {
    value = value % 2n ? 3n * value + 1n : value / 2n;
    steps += 1;
  }
  return String(steps);
}
