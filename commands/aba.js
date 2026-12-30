export const description = 'Validate a US bank routing number';

export function run([input]) {
  if (!/^\d{9}$/.test(input ?? '')) throw new Error('expected 9 digits');
  const sum = [...input].reduce((total, digit, index) => total + Number(digit) * [3, 7, 1][index % 3], 0);
  return sum && sum % 10 === 0 ? 'valid' : 'invalid';
}
