export const description = 'Chance of k events: poisson <average> <k>';

export function run(args) {
  const [average, count] = args.map(Number);
  if (args.length !== 2 || !(average > 0) || !Number.isInteger(count) || count < 0) throw new Error('expected <average> <k>');
  let chance = Math.exp(-average);
  for (let step = 1; step <= count; step += 1) chance *= average / step;
  return String(Number(chance.toFixed(6)));
}
