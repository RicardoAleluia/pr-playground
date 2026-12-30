export const description = 'Add the English ordinal suffix to a number';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const value = parse(input);
  const teen = value % 100 >= 11 && value % 100 <= 13;
  return `${value}${(!teen && { 1: 'st', 2: 'nd', 3: 'rd' }[value % 10]) || 'th'}`;
}
