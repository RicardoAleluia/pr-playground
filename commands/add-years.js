export const description = 'Add years to a date: add-years <YYYY-MM-DD> <years>';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

export function run([input, amount]) {
  const day = parse(input);
  const years = Number(amount);
  if (amount === undefined || !Number.isInteger(years)) throw new Error('expected a whole number of years');
  const [year, month] = [day.getUTCFullYear() + years, day.getUTCMonth()];
  const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return new Date(Date.UTC(year, month, Math.min(day.getUTCDate(), lastDay))).toISOString().slice(0, 10);
}
