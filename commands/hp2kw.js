export const description = 'Convert mechanical horsepower to kilowatts';

export function run([input]) {
  const value = Number(input);
  if (!input?.trim() || !Number.isFinite(value)) throw new Error('expected a number');
  return String(Number((value * 0.745699872).toFixed(4)));
}
