export const description = 'Chance of k successes: binomial <trials> <k> <chance>';

export function run(args) {
  const [trials, hits, chance] = args.map(Number);
  if (args.length !== 3 || !Number.isInteger(trials) || !Number.isInteger(hits) || hits < 0 || hits > trials || trials > 500
    || !(chance >= 0 && chance <= 1)) throw new Error('expected <trials> <k> <chance from 0 to 1>');
  let ways = 1;
  for (let step = 1; step <= hits; step += 1) ways = (ways * (trials - hits + step)) / step;
  return String(Number((ways * chance ** hits * (1 - chance) ** (trials - hits)).toFixed(6)));
}
