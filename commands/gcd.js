export const description = 'Greatest common divisor';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run(args) {
  if (!args.length) throw new Error('expected one or more numbers');
  return String(args.map(parse).reduce((a, b) => {
    while (b) [a, b] = [b, a % b];
    return a;
  }));
}
