export const description = 'Convert binary to decimal';

export function run([input]) {
  if (!/^[01]+$/.test(input ?? '')) throw new Error('expected a binary number');
  return String(Number.parseInt(input, 2));
}
