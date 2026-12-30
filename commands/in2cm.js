export const description = 'Convert inches to centimetres';

export function run([input]) {
  const value = Number(input);
  if (input === undefined || Number.isNaN(value)) throw new Error('expected a number');
  return String(Number((value * 2.54).toFixed(2)));
}
