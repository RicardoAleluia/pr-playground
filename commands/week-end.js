export const description = 'Sunday of the week of a date';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

export function run([input]) {
  const day = parse(input);
  day.setUTCDate(day.getUTCDate() + ((7 - day.getUTCDay()) % 7));
  return day.toISOString().slice(0, 10);
}
