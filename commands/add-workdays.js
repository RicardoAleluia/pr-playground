export const description = 'Add working days: add-workdays <YYYY-MM-DD> <days>';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

export function run([input, amount]) {
  const day = parse(input);
  const days = Number(amount);
  if (amount === undefined || !Number.isInteger(days) || Math.abs(days) > 100_000) throw new Error('expected a whole number of days');
  for (let left = Math.abs(days); left > 0;) {
    day.setUTCDate(day.getUTCDate() + Math.sign(days));
    if (day.getUTCDay() % 6) left -= 1;
  }
  return day.toISOString().slice(0, 10);
}
