export const description = 'Check whether a date is a Saturday or Sunday';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

export function run([input]) {
  return parse(input).getUTCDay() % 6 === 0 ? 'yes' : 'no';
}
