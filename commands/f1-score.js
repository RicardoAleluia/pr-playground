export const description = 'Precision, recall and F1: f1-score <hits> <false alarms> <misses>';

export function run(args) {
  const [hits, alarms, misses] = args.map(Number);
  if (args.length !== 3 || !(hits > 0) || !(alarms >= 0) || !(misses >= 0)) throw new Error('expected <hits> <false alarms> <misses>');
  const [precision, recall, score] = [hits / (hits + alarms), hits / (hits + misses), (2 * hits) / (2 * hits + alarms + misses)];
  return `precision: ${precision.toFixed(4)}\nrecall: ${recall.toFixed(4)}\nf1: ${score.toFixed(4)}`;
}
