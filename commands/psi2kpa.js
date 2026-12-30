export const description = 'Convert psi to kilopascals';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 6.894757293).toFixed(4)));
}
