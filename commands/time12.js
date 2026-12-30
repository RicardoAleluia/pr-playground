export const description = 'Convert a 24-hour time to 12-hour time';

export function run([input]) {
  const match = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(input ?? '');
  if (!match) throw new Error('expected a time such as 14:30');
  const hour = Number(match[1]);
  return `${hour % 12 || 12}:${match[2]} ${hour < 12 ? 'AM' : 'PM'}`;
}
