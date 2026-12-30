export const description = 'Weekday of a date: weekday <YYYY-MM-DD>';

export function run([input]) {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) throw new Error('expected a date as YYYY-MM-DD');
  return date.toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' });
}
