export const description = 'Convert Celsius to Fahrenheit';

export function run([input]) {
  const value = Number(input);
  if (input === undefined || Number.isNaN(value)) throw new Error('expected a number');
  return String(Number(((value * 9) / 5 + 32).toFixed(2)));
}
