export const description = 'Modular inverse: mod-inverse <number> <modulus>';

export function run(args) {
  if (args.length !== 2 || !args.every((arg) => /^\d+$/.test(arg))) throw new Error('expected <number> <modulus>');
  const [value, modulus] = args.map(BigInt);
  if (modulus < 2n) throw new Error('expected a modulus of at least 2');
  let [r, nextR, t, nextT] = [modulus, value % modulus, 0n, 1n];
  while (nextR) {
    const quotient = r / nextR;
    [r, nextR] = [nextR, r - quotient * nextR];
    [t, nextT] = [nextT, t - quotient * nextT];
  }
  if (r !== 1n) throw new Error('no inverse exists');
  return String((t + modulus) % modulus);
}
