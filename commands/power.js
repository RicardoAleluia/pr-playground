export const description = 'Raise to a power: power <base> <exponent>';

export function run(args) {
  if (args.length !== 2 || !/^-?\d+$/.test(args[0]) || !/^\d+$/.test(args[1])) {
    throw new Error('expected a whole base and a non-negative exponent');
  }
  return String(BigInt(args[0]) ** BigInt(args[1]));
}
