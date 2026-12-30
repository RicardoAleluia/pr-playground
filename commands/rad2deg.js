export const description = 'Convert radians to degrees';

export function run([input]) {
  const value = Number(input);
  if (input === undefined || Number.isNaN(value)) throw new Error('expected a number');
  return String(Number(((value * 180) / Math.PI).toFixed(6)));
}
