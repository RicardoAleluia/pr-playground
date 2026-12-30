export const description = 'Square root of a number';

export function run([input]) {
  const value = Number(input);
  if (input === undefined || !(value >= 0)) throw new Error('expected a non-negative number');
  return String(Math.sqrt(value));
}
