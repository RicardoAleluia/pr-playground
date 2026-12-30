export const description = 'Convert parsecs to light-years';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 3.261563777).toFixed(4)));
}
