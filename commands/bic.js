export const description = 'Check the format of a BIC/SWIFT bank code';

export function run([input]) {
  return /^[A-Z]{6}[A-Z\d]{2}(?:[A-Z\d]{3})?$/i.test(input ?? '') ? 'yes' : 'no';
}
