export const description = 'Season of a date: season <YYYY-MM-DD> [north|south]';

const parse = (input) => {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    throw new Error('expected a date as YYYY-MM-DD');
  }
  return date;
};

const seasons = ['winter', 'spring', 'summer', 'autumn'];

export function run([input, half = 'north']) {
  if (half !== 'north' && half !== 'south') throw new Error('expected north or south');
  const index = Math.floor(((parse(input).getUTCMonth() + 1) % 12) / 3);
  return seasons[(index + (half === 'south' ? 2 : 0)) % 4];
}
