export const description = 'Number of ISO weeks in a year';

export function run([input]) {
  if (!/^\d{4}$/.test(input ?? '')) throw new Error('expected a year such as 2026');
  const day = new Date(`${input}-12-31T00:00:00Z`).getUTCDay();
  const first = new Date(`${input}-01-01T00:00:00Z`).getUTCDay();
  return day === 4 || first === 4 ? '53' : '52';
}
