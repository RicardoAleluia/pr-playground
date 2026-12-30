export const description = 'Add fractions such as 1/2 1/3';

const gcd = (a, b) => (b ? gcd(b, a % b) : a);

export function run(args) {
  const fractions = args.map((arg) => /^(-?\d+)\/(\d+)$/.exec(arg)?.slice(1).map(Number));
  if (!fractions.length || !fractions.every((part) => part?.[1])) throw new Error('expected fractions such as 1/2 1/3');
  const [top, bottom] = fractions.reduce(([a, b], [c, d]) => [a * d + c * b, b * d]);
  const divisor = gcd(Math.abs(top), bottom);
  return bottom === divisor ? String(top / divisor) : `${top / divisor}/${bottom / divisor}`;
}
