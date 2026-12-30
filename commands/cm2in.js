export const description = 'Convert centimetres to inches';

export function run([input]) {
  const value = Number(input);
  if (input === undefined || Number.isNaN(value)) throw new Error('expected a number');
  return String(Number((value / 2.54).toFixed(2)));
}
