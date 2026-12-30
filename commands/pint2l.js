export const description = 'Convert UK pints to litres';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 0.56826125).toFixed(4)));
}
