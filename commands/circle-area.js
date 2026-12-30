export const description = 'Area of a circle from its radius';

export function run([input]) {
  const radius = Number(input);
  if (!(radius > 0)) throw new Error('expected a positive radius');
  return String(Number((Math.PI * radius ** 2).toFixed(4)));
}
