export const description = 'Quotient and remainder: divmod <a> <b>';

export function run(args) {
  const [a, b] = args.map(Number);
  if (args.length !== 2 || !Number.isInteger(a) || !Number.isInteger(b)) throw new Error('expected two whole numbers');
  if (b === 0) throw new Error('cannot divide by zero');
  const quotient = Math.floor(a / b);
  return `${quotient} remainder ${a - quotient * b}`;
}
