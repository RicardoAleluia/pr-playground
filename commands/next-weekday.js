export const description = 'Next given weekday after a date: next-weekday <date> <day>';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

const names = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

export function run([input, name = '']) {
  const day = parse(input);
  const target = names.indexOf(name.slice(0, 3).toLowerCase());
  if (target === -1) throw new Error('expected a weekday such as friday');
  day.setUTCDate(day.getUTCDate() + (((target - day.getUTCDay() + 6) % 7) + 1));
  return day.toISOString().slice(0, 10);
}
