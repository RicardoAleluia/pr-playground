export const description = 'Divide a length by the golden ratio';

export function run([input]) {
  const length = Number(input);
  if (!(length > 0)) throw new Error('expected a positive length');
  const long = length / ((1 + Math.sqrt(5)) / 2);
  return `${long.toFixed(2)} ${(length - long).toFixed(2)}`;
}
