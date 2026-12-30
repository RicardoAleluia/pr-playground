export const description = 'Date of the nth weekday: nth-weekday <YYYY-MM> <n> <day>';

const names = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

export function run([month, position, name = '']) {
  const target = names.indexOf(name.slice(0, 3).toLowerCase());
  const nth = Number(position);
  if (!/^\d{4}-(?:0[1-9]|1[0-2])$/.test(month ?? '') || target === -1 || ![1, 2, 3, 4, 5].includes(nth)) {
    throw new Error('expected <YYYY-MM> <1-5> <weekday>');
  }
  const day = new Date(`${month}-01T00:00:00Z`);
  day.setUTCDate(1 + ((target - day.getUTCDay() + 7) % 7) + (nth - 1) * 7);
  const output = day.toISOString().slice(0, 10);
  if (!output.startsWith(month)) throw new Error('the month has no such day');
  return output;
}
