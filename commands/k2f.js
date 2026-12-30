export const description = 'Convert kelvin to Fahrenheit';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((((value - 273.15) * 9) / 5 + 32).toFixed(4)));
}
