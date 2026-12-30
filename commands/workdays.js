export const description = 'Count Monday to Friday between two dates, both included';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

export function run([from, to]) {
  const [start, end] = [parse(from), parse(to)].sort((a, b) => a - b);
  const days = (end - start) / 86_400_000 + 1;
  let total = Math.floor(days / 7) * 5;
  for (let offset = 0; offset < days % 7; offset += 1) if ((start.getUTCDay() + offset) % 7 % 6) total += 1;
  return String(total);
}
