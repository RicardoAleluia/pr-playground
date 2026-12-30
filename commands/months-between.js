export const description = 'Whole months between two dates';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

export function run([from, to]) {
  const [start, end] = [parse(from), parse(to)].sort((a, b) => a - b);
  const months = (end.getUTCFullYear() - start.getUTCFullYear()) * 12 + end.getUTCMonth() - start.getUTCMonth();
  return String(end.getUTCDate() < start.getUTCDate() ? months - 1 : months);
}
