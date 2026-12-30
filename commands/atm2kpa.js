export const description = 'Convert atmospheres to kilopascals';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 101.325).toFixed(4)));
}
