export const description = 'Convert degrees to radians';

export function run([input]) {
  const value = Number(input);
  if (input === undefined || Number.isNaN(value)) throw new Error('expected a number');
  return String(Number(((value * Math.PI) / 180).toFixed(6)));
}
