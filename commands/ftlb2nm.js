export const description = 'Convert foot-pounds to newton-metres';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 1.3558179483).toFixed(4)));
}
