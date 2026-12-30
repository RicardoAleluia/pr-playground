export const description = 'Convert stones to kilograms';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 6.35029318).toFixed(4)));
}
