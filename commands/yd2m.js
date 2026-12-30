export const description = 'Convert yards to metres';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 0.9144).toFixed(4)));
}
