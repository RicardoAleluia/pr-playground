export const description = 'Period in seconds of a pendulum: pendulum <metres>';

export function run([input]) {
  const metres = Number(input);
  if (!(metres > 0)) throw new Error('expected a positive <metres>');
  return String(Number((2 * Math.PI * Math.sqrt(metres / 9.80665)).toPrecision(6)));
}
