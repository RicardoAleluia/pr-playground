export const description = 'Count how often each digit appears in a number';

export function run([input]) {
  if (!/^\d+$/.test(input ?? '')) throw new Error('expected a whole number');
  return [...new Set(input)].sort().map((digit) => `${digit}: ${input.split(digit).length - 1}`).join('\n');
}
