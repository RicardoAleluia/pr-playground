export const description = 'Average speed in km/h: avg-speed <km> <H:MM>';

export function run([distance, time]) {
  const match = /^(\d+):([0-5]\d)$/.exec(time ?? '');
  const hours = match ? Number(match[1]) + match[2] / 60 : 0;
  if (!(Number(distance) > 0) || !hours) throw new Error('expected <km> <H:MM>');
  return String(Number((distance / hours).toFixed(2)));
}
