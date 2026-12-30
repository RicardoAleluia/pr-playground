export const description = 'Log-odds of a probability';

export function run([input]) {
  const chance = Number(input);
  if (!(chance > 0 && chance < 1)) throw new Error('expected a number between 0 and 1');
  return String(Number(Math.log(chance / (1 - chance)).toFixed(4)));
}
