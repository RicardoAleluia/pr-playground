export const description = 'European shoe size from the foot length in centimetres';

export function run([input]) {
  const length = Number(input);
  if (!(length >= 8 && length <= 40)) throw new Error('expected a length from 8 to 40 cm');
  return String(Math.round((length + 1.5) * 1.5 * 2) / 2);
}
