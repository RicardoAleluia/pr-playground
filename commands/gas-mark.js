export const description = 'Convert an oven gas mark to Celsius';

export function run([input]) {
  const mark = Number(input);
  if (!Number.isInteger(mark) || mark < 1 || mark > 9) throw new Error('expected a gas mark from 1 to 9');
  return String([140, 150, 160, 180, 190, 200, 220, 230, 240][mark - 1]);
}
