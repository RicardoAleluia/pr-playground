export const description = 'Write a date as MM/DD/YYYY';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

export function run([input]) {
  const [year, month, day] = parse(input).toISOString().slice(0, 10).split('-');
  return `${month}/${day}/${year}`;
}
