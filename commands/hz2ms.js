export const description = 'Milliseconds per cycle of a frequency: hz2ms <hertz>';

export function run([input]) {
  const hertz = Number(input);
  if (!(hertz > 0)) throw new Error('expected a positive <hertz>');
  return String(Number((1000 / hertz).toPrecision(6)));
}
