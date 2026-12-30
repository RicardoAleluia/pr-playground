export const description = 'Clock emoji closest to a time';

export function run([input]) {
  const match = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(input ?? '');
  if (!match) throw new Error('expected a time such as 3:30');
  const halves = Math.round((Number(match[1]) * 60 + Number(match[2])) / 30) % 24;
  const hour = (Math.floor(halves / 2) + 11) % 12;
  return String.fromCodePoint((halves % 2 ? 0x1f55c : 0x1f550) + hour);
}
