export const description = 'How much of the year has passed at the end of a date';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

export function run([input]) {
  const day = parse(input);
  const [start, end] = [0, 1].map((offset) => Date.UTC(day.getUTCFullYear() + offset, 0, 1));
  return `${(((day - start + 86_400_000) / (end - start)) * 100).toFixed(1)}%`;
}
