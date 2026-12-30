export const description = 'Reverse the digits of a number';

export function run([input]) {
  if (!/^-?\d+$/.test(input ?? '')) throw new Error('expected a whole number');
  const digits = BigInt([...input.replace('-', '')].reverse().join(''));
  return String(input.startsWith('-') ? -digits : digits);
}
