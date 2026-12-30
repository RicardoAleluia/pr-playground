export const description = 'Convert kilojoules to kilocalories';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value / 4.184).toFixed(4)));
}
