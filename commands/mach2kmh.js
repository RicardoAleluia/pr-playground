export const description = 'Convert Mach at sea level to km/h';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 1225.044).toFixed(4)));
}
