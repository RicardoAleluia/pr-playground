export const description = 'Approximate phase of the moon on a date';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

const names = ['new moon', 'waxing crescent', 'first quarter', 'waxing gibbous', 'full moon', 'waning gibbous', 'last quarter', 'waning crescent'];

export function run([input]) {
  const month = 29.530588853;
  const days = (parse(input) - Date.UTC(2000, 0, 6, 18, 14)) / 86_400_000 + 0.5;
  const age = ((days % month) + month) % month;
  return names[Math.round((age / month) * 8) % 8];
}
