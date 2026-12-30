export const description = 'Divide: divide <a> <b>';

export function run(args) {
  const [a, b] = args.map(Number);
  if (args.length !== 2 || !Number.isFinite(a) || !Number.isFinite(b)) throw new Error('expected two numbers');
  if (b === 0) throw new Error('cannot divide by zero');
  return String(a / b);
}
