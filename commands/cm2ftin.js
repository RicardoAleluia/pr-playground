export const description = 'Convert centimetres to feet and inches';

export function run([input]) {
  const value = Number(input);
  if (!(value >= 0)) throw new Error('expected a positive number');
  const inches = Math.round(value / 2.54);
  return `${Math.floor(inches / 12)}'${inches % 12}"`;
}
