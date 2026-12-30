export const description = 'Modular power: mod-pow <base> <exponent> <modulus>';

export function run(args) {
  if (args.length !== 3 || !args.every((arg) => /^\d+$/.test(arg)) || BigInt(args[2]) === 0n) {
    throw new Error('expected <base> <exponent> <modulus>');
  }
  let [base, exponent, modulus] = args.map(BigInt);
  let result = 1n % modulus;
  base %= modulus;
  while (exponent > 0n) {
    if (exponent & 1n) result = (result * base) % modulus;
    base = (base * base) % modulus;
    exponent >>= 1n;
  }
  return String(result);
}
