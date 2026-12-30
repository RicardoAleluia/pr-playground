export const description = 'Number of days in a month: days-in-month <YYYY-MM>';

export function run([input]) {
  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(input ?? '');
  if (!match) throw new Error('expected a month as YYYY-MM');
  return String(new Date(Date.UTC(Number(match[1]), Number(match[2]), 0)).getUTCDate());
}
