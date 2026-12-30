export const description = 'Number of days in a year';

export function run([input]) {
  if (!/^\d{1,4}$/.test(input ?? '')) throw new Error('expected a year');
  const year = Number(input);
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? '366' : '365';
}
