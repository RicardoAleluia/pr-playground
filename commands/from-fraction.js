export const description = 'Convert a fraction such as 3/4 to a decimal';

export function run([input]) {
  const match = /^(-?\d+)\/(\d+)$/.exec(input ?? '');
  if (!match || Number(match[2]) === 0) throw new Error('expected a fraction such as 3/4');
  return String(Number(match[1]) / Number(match[2]));
}
