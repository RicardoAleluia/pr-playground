export const description = 'Angle between the hands of a clock';

export function run([input]) {
  const match = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(input ?? '');
  if (!match) throw new Error('expected a time such as 3:30');
  const angle = Math.abs((Number(match[1]) % 12) * 30 - Number(match[2]) * 5.5);
  return String(Math.min(angle, 360 - angle));
}
