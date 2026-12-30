export const description = 'Boiling point of water in Celsius at an altitude in metres';

export function run([input]) {
  const altitude = Number(input);
  if (!input?.trim() || !(altitude >= -430 && altitude <= 9000)) throw new Error('expected an altitude from -430 to 9000 metres');
  const pressure = 760 * (1 - 2.25577e-5 * altitude) ** 5.25588;
  return (1730.63 / (8.07131 - Math.log10(pressure)) - 233.426).toFixed(1);
}
