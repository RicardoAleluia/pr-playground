export const description = 'Convert oil barrels to litres';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 158.987294928).toFixed(4)));
}
