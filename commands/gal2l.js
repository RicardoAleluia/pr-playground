export const description = 'Convert US gallons to litres';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 3.785411784).toFixed(4)));
}
