export const description = 'Convert feet to inches';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 12).toFixed(4)));
}
