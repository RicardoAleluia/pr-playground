export const description = 'Convert megabits per second to megabytes per second';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value / 8).toFixed(4)));
}
