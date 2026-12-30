export const description = 'Convert feet to metres';

export function run([input]) {
  const value = Number(input);
  if (input === undefined || Number.isNaN(value)) throw new Error('expected a number');
  return String(Number((value * 0.3048).toFixed(2)));
}
