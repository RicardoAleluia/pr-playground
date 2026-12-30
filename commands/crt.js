export const description = 'Chinese remainder theorem from remainder:modulus pairs';

export function run(args) {
  const pairs = args.map((arg) => /^(\d+):([1-9]\d*)$/.exec(arg)?.slice(1).map(BigInt));
  if (!pairs.length || pairs.includes(undefined)) throw new Error('expected pairs such as 2:3 3:5 2:7');
  let [value, step] = [0n, 1n];
  for (const [remainder, modulus] of pairs) {
    let tries = 0n;
    while (value % modulus !== remainder % modulus) {
      value += step;
      tries += 1n;
      if (tries > modulus || tries > 1_000_000n) throw new Error('no solution found');
    }
    let [a, b] = [step, modulus];
    while (b) [a, b] = [b, a % b];
    step = (step / a) * modulus;
  }
  return `${value} (mod ${step})`;
}
