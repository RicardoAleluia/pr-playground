export const description = 'Convert square feet to square metres';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 0.09290304).toFixed(4)));
}
