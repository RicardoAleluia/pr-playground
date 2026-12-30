export const description = 'Whole part of the square root of any big integer';

export function run([input]) {
  if (!/^\d+$/.test(input ?? '')) throw new Error('expected a whole number');
  const value = BigInt(input);
  if (value < 2n) return String(value);
  let guess = value;
  let next = (guess + 1n) / 2n;
  while (next < guess) {
    guess = next;
    next = (guess + value / guess) / 2n;
  }
  return String(guess);
}
