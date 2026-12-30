export const description = 'Convert carats to grams';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 0.2).toFixed(4)));
}
