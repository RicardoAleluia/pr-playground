export const description = 'Quarter of a date';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) throw new Error('expected a date as YYYY-MM-DD');
  return date;
};

export function run([input]) {
  return `Q${Math.floor(parse(input).getUTCMonth() / 3) + 1}`;
}
