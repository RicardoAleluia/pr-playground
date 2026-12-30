export const description = 'Convert Fahrenheit to Celsius';

export function run([input]) {
  const value = Number(input);
  if (input === undefined || Number.isNaN(value)) throw new Error('expected a number');
  return String(Number((((value - 32) * 5) / 9).toFixed(2)));
}
