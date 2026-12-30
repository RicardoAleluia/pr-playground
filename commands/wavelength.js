export const description = 'Wavelength in metres of a radio or light wave: wavelength <hertz>';

export function run([input]) {
  const hertz = Number(input);
  if (!(hertz > 0)) throw new Error('expected a positive <hertz>');
  return String(Number((299_792_458 / hertz).toPrecision(6)));
}
