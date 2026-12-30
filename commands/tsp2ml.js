export const description = 'Convert US teaspoons to millilitres';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 4.92892159375).toFixed(4)));
}
