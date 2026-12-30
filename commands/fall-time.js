export const description = 'Seconds to fall from a height in metres, without air: fall-time <metres>';

export function run([input]) {
  const metres = Number(input);
  if (!(metres > 0)) throw new Error('expected a positive <metres>');
  return String(Number((Math.sqrt((2 * metres) / 9.80665)).toPrecision(6)));
}
