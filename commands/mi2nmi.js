export const description = 'Convert miles to nautical miles';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number(((value * 1.609344) / 1.852).toFixed(4)));
}
