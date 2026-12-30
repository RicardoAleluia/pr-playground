export const description = 'Add days to a date: add-days <YYYY-MM-DD> <days>';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) throw new Error('expected a date as YYYY-MM-DD');
  return date;
};

export function run([input, amount]) {
  const day = parse(input);
  const days = Number(amount);
  if (amount === undefined || !Number.isInteger(days)) throw new Error('expected a whole number of days');
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
}
