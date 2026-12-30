export const description = 'Days between two dates (YYYY-MM-DD)';

const parse = (input) => {
  const time = Date.parse(`${input}T00:00:00Z`);
  if (Number.isNaN(time)) throw new Error('expected two dates as YYYY-MM-DD');
  return time;
};

export function run([start, end]) {
  return String(Math.round((parse(end) - parse(start)) / 86_400_000));
}
