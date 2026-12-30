export const description = 'Write a date as DD/MM/YYYY';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

export function run([input]) {
  return parse(input).toISOString().slice(0, 10).split('-').reverse().join('/');
}
