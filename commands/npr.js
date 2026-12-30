export const description = 'Ways to arrange r of n items: npr <n> <r>';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([items, picks]) {
  const [n, r] = [parse(items), parse(picks)];
  if (r > n || n > 10_000) throw new Error('expected r <= n <= 10000');
  let result = 1n;
  for (let step = 0; step < r; step += 1) result *= BigInt(n - step);
  return String(result);
}
