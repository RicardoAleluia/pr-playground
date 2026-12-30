export const description = 'Convert a power ratio to decibels: ratio2db <ratio>';

export function run([input]) {
  const ratio = Number(input);
  if (!(ratio > 0)) throw new Error('expected a positive <ratio>');
  return String(Number((10 * Math.log10(ratio)).toPrecision(6)));
}
