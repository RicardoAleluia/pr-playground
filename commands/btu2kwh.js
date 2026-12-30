export const description = 'Convert BTU to kilowatt-hours';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 0.00029307107017).toFixed(4)));
}
