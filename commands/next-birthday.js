export const description = 'Days until a birthday: next-birthday <birth date> <today>';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

export function run([from, to]) {
  const [birth, today] = [parse(from), parse(to)];
  const at = (year) => Date.UTC(year, birth.getUTCMonth(), birth.getUTCDate());
  const year = today.getUTCFullYear();
  const next = at(year) >= today.getTime() ? at(year) : at(year + 1);
  return String((next - today) / 86_400_000);
}
