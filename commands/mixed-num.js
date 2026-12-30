export const description = 'Write a fraction as a mixed number';

const gcd = (a, b) => (b ? gcd(b, a % b) : a);

export function run([input]) {
  const match = /^(\d+)\/(\d+)$/.exec(input ?? '');
  if (!match || Number(match[2]) === 0) throw new Error('expected a fraction such as 7/3');
  const [top, bottom] = [Number(match[1]), Number(match[2])];
  const [whole, rest] = [Math.floor(top / bottom), top % bottom];
  if (!rest) return String(whole);
  const divisor = gcd(rest, bottom);
  return `${whole ? `${whole} ` : ''}${rest / divisor}/${bottom / divisor}`;
}
