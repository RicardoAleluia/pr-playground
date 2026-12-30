export const description = 'Check whether 2^p - 1 is prime (Lucas-Lehmer), p up to 3000';

const parse = (input) => {
  const value = Number(input);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('expected a positive integer');
  return value;
};

export function run([input]) {
  const power = parse(input);
  if (power > 3000) throw new Error('expected an exponent up to 3000');
  if (power === 2) return 'yes';
  for (let divisor = 2; divisor * divisor <= power; divisor += 1) if (power % divisor === 0) return 'no';
  if (power === 1) return 'no';
  const modulus = 2n ** BigInt(power) - 1n;
  let value = 4n;
  for (let step = 2; step < power; step += 1) value = (value * value - 2n) % modulus;
  return value === 0n ? 'yes' : 'no';
}
