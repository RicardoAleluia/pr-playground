export const description = 'List the dates between two dates, up to 366 days';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

export function run([from, to]) {
  const [start, end] = [parse(from), parse(to)];
  const days = (end - start) / 86_400_000;
  if (days < 0 || days > 366) throw new Error('expected an end date up to 366 days after the start');
  return Array.from({ length: days + 1 }, (_, index) => new Date(start.getTime() + index * 86_400_000).toISOString().slice(0, 10)).join('\n');
}
