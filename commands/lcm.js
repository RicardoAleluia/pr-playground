export const description = 'Least common multiple';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

const gcd = (a, b) => (b ? gcd(b, a % b) : a);

export function run(args) {
  if (!args.length) throw new Error('expected one or more numbers');
  return String(args.map(parse).reduce((a, b) => (a / gcd(a, b)) * b));
}
