export const description = 'Convert ounces to grams';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 28.349523125).toFixed(4)));
}
