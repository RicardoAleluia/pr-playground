export const description = 'Check whether two numbers share no divisor but 1';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

const gcd = (a, b) => (b ? gcd(b, a % b) : a);

export function run([left, right]) {
  return gcd(parse(left), parse(right)) === 1 ? 'yes' : 'no';
}
