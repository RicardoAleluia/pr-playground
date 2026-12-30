export const description = 'Dates when someone turns 5000, 10000, 15000... days old';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

export function run([input]) {
  const birth = parse(input);
  return [5000, 10_000, 15_000, 20_000, 25_000, 30_000]
    .map((days) => `${days}: ${new Date(birth.getTime() + days * 86_400_000).toISOString().slice(0, 10)}`)
    .join('\n');
}
