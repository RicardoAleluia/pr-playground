export const description = 'Bitwise XOR of whole numbers';

export function run(args) {
  if (!args.length || !args.every((arg) => /^\d+$/.test(arg))) throw new Error('expected whole numbers');
  return String(args.map((arg) => BigInt(arg)).reduce((total, value) => total ^ value));
}
