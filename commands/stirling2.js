export const description = 'Ways to split n items into k groups: stirling2 <n> <k>';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([items, groups]) {
  const [n, k] = [parse(items), parse(groups)];
  if (n > 500 || k > n) throw new Error('expected k <= n <= 500');
  let row = [1n];
  for (let size = 1; size <= n; size += 1) {
    row = Array.from({ length: size + 1 }, (_, index) => BigInt(index) * (row[index] ?? 0n) + (row[index - 1] ?? 0n));
  }
  return String(row[k]);
}
