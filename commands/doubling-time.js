export const description = 'Years for money to double at a yearly rate';

export function run([input]) {
  const rate = Number(input);
  if (!(rate > 0)) throw new Error('expected a positive yearly rate');
  return String(Number((Math.log(2) / Math.log(1 + rate / 100)).toFixed(2)));
}
