export const description = 'Speed in m/s after falling some metres, without air: fall-speed <metres>';

export function run([input]) {
  const metres = Number(input);
  if (!(metres > 0)) throw new Error('expected a positive <metres>');
  return String(Number((Math.sqrt(2 * 9.80665 * metres)).toPrecision(6)));
}
