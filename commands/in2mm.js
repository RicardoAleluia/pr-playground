export const description = 'Convert inches to millimetres';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 25.4).toFixed(4)));
}
