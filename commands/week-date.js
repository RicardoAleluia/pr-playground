export const description = 'Monday of an ISO week such as 2026-W53';

export function run([input]) {
  const match = /^(\d{4})-?W(\d{2})$/i.exec(input ?? '');
  if (!match) throw new Error('expected a week such as 2026-W53');
  const date = new Date(`${match[1]}-01-04T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7) + (Number(match[2]) - 1) * 7);
  const thursday = new Date(date.getTime() + 3 * 86_400_000);
  if (match[2] === '00' || thursday.getUTCFullYear() !== Number(match[1])) throw new Error('the year has no such week');
  return date.toISOString().slice(0, 10);
}
