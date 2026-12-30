export const description = 'Check whether a number is even';

export function run([input]) {
  if (!/^-?\d+$/.test(input ?? '')) throw new Error('expected a whole number');
  return BigInt(input) % 2n === 0n ? 'yes' : 'no';
}
