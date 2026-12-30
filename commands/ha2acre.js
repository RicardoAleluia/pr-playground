export const description = 'Convert hectares to acres';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value / 0.40468564224).toFixed(4)));
}
