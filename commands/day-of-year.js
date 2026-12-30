export const description = 'Day number within the year of a date';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) throw new Error('expected a date as YYYY-MM-DD');
  return date;
};

export function run([input]) {
  const day = parse(input);
  return String((day - Date.UTC(day.getUTCFullYear(), 0, 1)) / 86_400_000 + 1);
}
