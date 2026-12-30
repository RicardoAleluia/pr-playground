export const description = 'Chance that two of n people share a birthday';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const people = parse(input);
  let different = 1;
  for (let index = 0; index < Math.min(people, 366); index += 1) different *= (365 - index) / 365;
  return `${((1 - different) * 100).toFixed(2)}%`;
}
