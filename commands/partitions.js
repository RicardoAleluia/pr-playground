export const description = 'Count the ways to write n as a sum, up to 5000';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

export function run([input]) {
  const total = parse(input);
  if (total > 5000) throw new Error('expected a number up to 5000');
  const ways = [1n, ...Array(total).fill(0n)];
  for (let part = 1; part <= total; part += 1) {
    for (let sum = part; sum <= total; sum += 1) ways[sum] += ways[sum - part];
  }
  return String(ways[total]);
}
