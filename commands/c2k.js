export const description = 'Convert Celsius to kelvin';

export function run([input]) {
  const value = Number(input);
  if (input === undefined || Number.isNaN(value)) throw new Error('expected a number');
  return String(Number((value + 273.15).toFixed(2)));
}
