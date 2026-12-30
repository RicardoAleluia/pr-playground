export const description = 'Add weeks to a date: add-weeks <YYYY-MM-DD> <weeks>';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

export function run([input, amount]) {
  const day = parse(input);
  const weeks = Number(amount);
  if (amount === undefined || !Number.isInteger(weeks)) throw new Error('expected a whole number of weeks');
  day.setUTCDate(day.getUTCDate() + weeks * 7);
  return day.toISOString().slice(0, 10);
}
