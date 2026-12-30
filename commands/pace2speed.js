export const description = 'Convert a pace such as 5:00 per km to km/h';

export function run([input]) {
  const match = /^(\d+):([0-5]\d)$/.exec(input ?? '');
  const minutes = match ? Number(match[1]) + match[2] / 60 : 0;
  if (!minutes) throw new Error('expected a pace such as 5:00');
  return String(Number((60 / minutes).toFixed(2)));
}
