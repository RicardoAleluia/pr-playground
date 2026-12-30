export const description = 'Convert US tablespoons to millilitres';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 14.78676478125).toFixed(4)));
}
