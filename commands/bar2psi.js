export const description = 'Convert bar to psi';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value / 0.0689475729).toFixed(4)));
}
