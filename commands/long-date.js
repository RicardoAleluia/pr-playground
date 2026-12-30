export const description = 'Write a date in full, such as 30 December 2026';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December'];

export function run([input]) {
  const day = parse(input);
  return `${day.getUTCDate()} ${names[day.getUTCMonth()]} ${day.getUTCFullYear()}`;
}
