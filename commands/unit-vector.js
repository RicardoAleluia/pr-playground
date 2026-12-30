export const description = 'Scale a vector such as 3,4 to length 1';

export function run([input]) {
  const values = (input ?? '').split(',').map(Number);
  const size = Math.hypot(...values);
  if (!(size > 0)) throw new Error('expected a vector such as 3,4');
  return values.map((value) => Number((value / size).toFixed(4))).join(',');
}
