export const description = 'Check the format of a Portuguese postcode';

export function run([input]) {
  return /^[1-9]\d{3}-\d{3}$/.test(input ?? '') ? 'yes' : 'no';
}
