export const description = 'Base-10 logarithm of a number';

export function run([input]) {
  const value = Number(input);
  if (!(value > 0)) throw new Error('expected a positive number');
  return String(Math.log10(value));
}
