export const description = 'Convert revolutions per minute to hertz';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value / 60).toFixed(4)));
}
