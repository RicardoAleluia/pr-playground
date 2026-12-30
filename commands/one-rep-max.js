export const description = 'Estimated one-rep max (Epley): one-rep-max <weight> <reps>';

export function run(args) {
  const [weight, reps] = args.map(Number);
  if (args.length !== 2 || !(weight > 0) || !Number.isInteger(reps) || reps < 1) throw new Error('expected <weight> <reps>');
  return String(Number((reps === 1 ? weight : weight * (1 + reps / 30)).toFixed(1)));
}
