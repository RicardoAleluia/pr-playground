export const description = 'Simplify a ratio: ratio <a> <b>';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

const gcd = (a, b) => (b ? gcd(b, a % b) : a);

export function run([left, right]) {
  const [a, b] = [parse(left), parse(right)];
  const divisor = gcd(a, b);
  return `${a / divisor}:${b / divisor}`;
}
