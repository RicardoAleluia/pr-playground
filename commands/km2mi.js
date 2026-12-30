export const description = 'Convert kilometres to miles';

export function run([input]) {
  const value = Number(input);
  if (input === undefined || Number.isNaN(value)) throw new Error('expected a number');
  return String(Number((value / 1.609344).toFixed(2)));
}
