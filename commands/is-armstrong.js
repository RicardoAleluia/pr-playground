export const description = 'Check whether a number is the sum of its digits to the nth power';

export function run([input]) {
  if (!/^(?:0|[1-9]\d*)$/.test(input ?? '')) throw new Error('expected a whole number');
  const total = [...input].reduce((sum, digit) => sum + BigInt(digit) ** BigInt(input.length), 0n);
  return total === BigInt(input) ? 'yes' : 'no';
}
