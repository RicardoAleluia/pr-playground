export const description = 'ISO week of a date';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) throw new Error('expected a date as YYYY-MM-DD');
  return date;
};

export function run([input]) {
  const day = parse(input);
  // The ISO year of a week is the year that contains its Thursday.
  day.setUTCDate(day.getUTCDate() + 4 - (day.getUTCDay() || 7));
  const year = day.getUTCFullYear();
  const week = Math.ceil(((day - Date.UTC(year, 0, 1)) / 86_400_000 + 1) / 7);
  return `${year}-W${String(week).padStart(2, '0')}`;
}
