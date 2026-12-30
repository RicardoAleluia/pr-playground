export const description = 'Circumference of a circle from its radius';

export function run([input]) {
  const radius = Number(input);
  if (!(radius > 0)) throw new Error('expected a positive radius');
  return String(Number((2 * Math.PI * radius).toFixed(4)));
}
