export const description = 'Convert a DD/MM/YYYY date to YYYY-MM-DD';

export function run([input]) {
  const match = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/.exec(input ?? '');
  if (!match) throw new Error('expected a date as DD/MM/YYYY');
  const output = `${match[3]}-${match[2].padStart(2, '0')}-${match[1].padStart(2, '0')}`;
  const date = new Date(`${output}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== output) throw new Error('the date does not exist');
  return output;
}
