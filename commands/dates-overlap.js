export const description = 'Days shared by two periods: dates-overlap <start> <end> <start> <end>';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

export function run(args) {
  const [start, end, start2, end2] = [0, 1, 2, 3].map((index) => parse(args[index]).getTime());
  if (end < start || end2 < start2) throw new Error('a period ends before it starts');
  return String(Math.max(0, (Math.min(end, end2) - Math.max(start, start2)) / 86_400_000 + 1));
}
