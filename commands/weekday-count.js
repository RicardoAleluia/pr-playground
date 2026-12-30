export const description = 'Count a weekday between two dates: weekday-count <from> <to> <day>';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

const names = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

export function run([from, to, name = '']) {
  const [start, end] = [parse(from), parse(to)];
  const target = names.indexOf(name.slice(0, 3).toLowerCase());
  if (target === -1 || end < start) throw new Error('expected <from> <to> <weekday>');
  const days = (end - start) / 86_400_000;
  const first = (target - start.getUTCDay() + 7) % 7;
  return String(first > days ? 0 : Math.floor((days - first) / 7) + 1);
}
