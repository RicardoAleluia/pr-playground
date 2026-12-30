export const description = 'Convert cubic feet to litres';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 28.316846592).toFixed(4)));
}
