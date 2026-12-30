export const description = 'Convert kilowatts to metric horsepower (cv)';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value / 0.73549875).toFixed(4)));
}
