export const description = 'Convert kilograms to pounds';

export function run([input]) {
  const value = Number(input);
  if (input === undefined || Number.isNaN(value)) throw new Error('expected a number');
  return String(Number((value / 0.45359237).toFixed(2)));
}
