export const description = 'Write a date in Portuguese, such as 30 de dezembro de 2026';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

const names = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho',
  'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

export function run([input]) {
  const day = parse(input);
  return `${day.getUTCDate()} de ${names[day.getUTCMonth()]} de ${day.getUTCFullYear()}`;
}
