export const description = 'Volume of a sphere from its radius';

export function run([input]) {
  const radius = Number(input);
  if (!(radius > 0)) throw new Error('expected a positive radius');
  return String(Number(((4 / 3) * Math.PI * radius ** 3).toFixed(4)));
}
