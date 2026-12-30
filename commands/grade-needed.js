export const description = 'Final exam grade needed: grade-needed <current> <exam weight %> <goal>';

export function run(args) {
  const [current, weight, goal] = args.map(Number);
  if (args.length !== 3 || !(current >= 0) || !(weight > 0 && weight <= 100) || !(goal >= 0)) throw new Error('expected <current> <exam weight %> <goal>');
  return String(Number(((goal - current * (1 - weight / 100)) / (weight / 100)).toFixed(2)));
}
