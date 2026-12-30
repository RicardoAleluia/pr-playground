export const description = 'Age on a date: age <birth date> <date>';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

export function run([from, to]) {
  const [birth, day] = [parse(from), parse(to)];
  if (day < birth) throw new Error('the date is before the birth date');
  const passed = day.toISOString().slice(5, 10) >= birth.toISOString().slice(5, 10);
  return String(day.getUTCFullYear() - birth.getUTCFullYear() - (passed ? 0 : 1));
}
