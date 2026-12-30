export const description = 'Simplify a fraction such as 6/8';

const gcd = (a, b) => (b ? gcd(b, a % b) : a);

export function run([input]) {
  const match = /^(-?\d+)\/(\d+)$/.exec(input ?? '');
  if (!match || Number(match[2]) === 0) throw new Error('expected a fraction such as 6/8');
  const [top, bottom] = [Number(match[1]), Number(match[2])];
  const divisor = gcd(Math.abs(top), bottom);
  return bottom === divisor ? String(top / divisor) : `${top / divisor}/${bottom / divisor}`;
}
