export const description = 'Check whether a YYYY-MM-DD date exists';

export function run([input]) {
  const date = new Date(`${input}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === input ? 'yes' : 'no';
}
