export const description = 'Add all the whole numbers between two numbers';

export function run(args) {
  if (args.length !== 2 || !args.every((arg) => /^-?\d+$/.test(arg))) throw new Error('expected <from> <to>');
  const [a, b] = args.map((arg) => BigInt(arg));
  const count = (b > a ? b - a : a - b) + 1n;
  return String(((a + b) * count) / 2n);
}
