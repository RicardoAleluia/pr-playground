export const description = 'Chance given a positive test: bayes <prior> <sensitivity> <false positives>';

export function run(args) {
  const [prior, hit, wrong] = args.map(Number);
  if (args.length !== 3 || ![prior, hit, wrong].every((value) => value >= 0 && value <= 1)) throw new Error('expected three chances from 0 to 1');
  const total = prior * hit + (1 - prior) * wrong;
  if (!total) throw new Error('a positive test is impossible');
  return String(Number(((prior * hit) / total).toFixed(4)));
}
