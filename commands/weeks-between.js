export const description = 'Whole weeks and days between two dates';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

export function run([from, to]) {
  const days = Math.abs(parse(to) - parse(from)) / 86_400_000;
  return `${Math.floor(days / 7)} weeks, ${days % 7} days`;
}
