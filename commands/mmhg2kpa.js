export const description = 'Convert mmHg to kilopascals';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 0.133322387415).toFixed(4)));
}
