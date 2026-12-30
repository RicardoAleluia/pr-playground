export const description = 'Check whether text is a decimal number';

export function run([input]) {
  return /^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(input ?? '') ? 'yes' : 'no';
}
