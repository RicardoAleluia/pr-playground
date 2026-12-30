export const description = 'Convert US miles per gallon to litres per 100 km';

export function run([input]) {
  const value = Number(input);
  if (!(value > 0)) throw new Error('expected a positive number');
  return String(Number((235.214583 / value).toFixed(2)));
}
