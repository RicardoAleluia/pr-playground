export const description = 'List the Fridays the 13th of a year';

export function run([input]) {
  if (!/^\d{4}$/.test(input ?? '')) throw new Error('expected a year such as 2026');
  return Array.from({ length: 12 }, (_, month) => `${input}-${String(month + 1).padStart(2, '0')}-13`)
    .filter((date) => new Date(`${date}T00:00:00Z`).getUTCDay() === 5)
    .join(' ');
}
