export const description = 'Convert a date to an Excel serial number';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

export function run([input]) {
  const serial = (parse(input) - Date.UTC(1899, 11, 30)) / 86_400_000;
  if (serial < 61) throw new Error('expected a date from 1900-03-01');
  return String(serial);
}
