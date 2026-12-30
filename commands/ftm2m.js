export const description = 'Convert fathoms to metres';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 1.8288).toFixed(4)));
}
