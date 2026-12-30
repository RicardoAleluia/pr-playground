export const description = 'Convert a decimal to a fraction';

const gcd = (a, b) => (b ? gcd(b, a % b) : a);

export function run([input]) {
  const match = /^(-?)(\d+)(?:\.(\d+))?$/.exec(input ?? '');
  if (!match) throw new Error('expected a decimal such as 0.75');
  const bottom = 10n ** BigInt(match[3]?.length ?? 0);
  const top = BigInt(match[2] + (match[3] ?? ''));
  const divisor = gcd(top, bottom);
  return `${top ? match[1] : ''}${top / divisor}${bottom === divisor ? '' : `/${bottom / divisor}`}`;
}
