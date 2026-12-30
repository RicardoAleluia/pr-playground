export const description = 'Convert US cups to millilitres';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 236.5882365).toFixed(4)));
}
