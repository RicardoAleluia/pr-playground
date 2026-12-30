export const description = 'Price after several discounts: stack-discounts <price> <percents>';

export function run([input, ...percents]) {
  const price = Number(input);
  if (!input || !(price >= 0) || !percents.length || !percents.every((percent) => percent >= 0 && percent <= 100)) throw new Error('expected <price> <percents>');
  return percents.reduce((total, percent) => total * (1 - percent / 100), price).toFixed(2);
}
