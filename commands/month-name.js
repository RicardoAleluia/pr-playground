export const description = 'English name of a month number';

const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December'];

export function run([input]) {
  const name = names[Number(input) - 1];
  if (!name) throw new Error('expected a number from 1 to 12');
  return name;
}
