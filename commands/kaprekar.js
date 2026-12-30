export const description = "Steps of Kaprekar's routine from a 4-digit number to 6174";

export function run([input]) {
  if (!/^\d{4}$/.test(input ?? '') || /^(\d)\1+$/.test(input)) throw new Error('expected 4 digits that are not all equal');
  const steps = [input];
  while (steps.at(-1) !== '6174') {
    const digits = [...steps.at(-1)].sort();
    steps.push(String(digits.toReversed().join('') - digits.join('')).padStart(4, '0'));
  }
  return steps.join(' ');
}
