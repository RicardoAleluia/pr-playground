export const description = 'Convert Fahrenheit to kelvin';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((((value - 32) * 5) / 9 + 273.15).toFixed(4)));
}
