export const description = 'Metres to stop a car on a dry road: stop-distance <km/h>';

export function run([input]) {
  const speed = Number(input) / 3.6;
  if (!(speed > 0)) throw new Error('expected a positive speed');
  return `reaction: ${speed.toFixed(1)}\nbraking: ${(speed ** 2 / (2 * 0.7 * 9.80665)).toFixed(1)}`;
}
