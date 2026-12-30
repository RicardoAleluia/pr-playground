export const description = 'Check whether a year is a leap year';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const year = parse(input);
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 'yes' : 'no';
}
