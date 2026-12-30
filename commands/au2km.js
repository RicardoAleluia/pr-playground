export const description = 'Convert astronomical units to kilometres';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 149_597_870.7).toFixed(4)));
}
