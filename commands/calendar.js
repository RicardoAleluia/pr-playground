export const description = 'Print the calendar of a month: calendar <YYYY-MM>';

export function run([input]) {
  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(input ?? '');
  if (!match) throw new Error('expected a month as YYYY-MM');
  const [year, month] = [Number(match[1]), Number(match[2])];
  const first = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
  const count = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells = [...Array(first).fill(''), ...Array.from({ length: count }, (_, index) => index + 1)];
  const rows = ['Mo Tu We Th Fr Sa Su'];
  for (let start = 0; start < cells.length; start += 7) {
    rows.push(cells.slice(start, start + 7).map((cell) => String(cell).padStart(2)).join(' '));
  }
  return rows.join('\n');
}
