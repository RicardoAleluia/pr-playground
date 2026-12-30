export const description = 'Date six months after a birthday, without the year';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

export function run([input]) {
  const day = parse(input);
  const month = day.getUTCMonth() + 6;
  const lastDay = new Date(Date.UTC(2001, month + 1, 0)).getUTCDate();
  return new Date(Date.UTC(2001, month, Math.min(day.getUTCDate(), lastDay))).toISOString().slice(5, 10);
}
