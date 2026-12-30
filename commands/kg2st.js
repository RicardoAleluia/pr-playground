export const description = 'Convert kilograms to stones';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value / 6.35029318).toFixed(4)));
}
