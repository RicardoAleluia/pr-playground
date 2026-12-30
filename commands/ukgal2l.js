export const description = 'Convert UK gallons to litres';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 4.54609).toFixed(4)));
}
