export const description = 'Convert square miles to square kilometres';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 2.589988110336).toFixed(4)));
}
