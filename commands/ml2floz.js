export const description = 'Convert millilitres to US fluid ounces';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value / 29.5735295625).toFixed(4)));
}
