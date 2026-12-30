export const description = 'Solve a/b = c/x: proportion <a> <b> <c>';

export function run(args) {
  const [a, b, c] = args.map(Number);
  if (args.length !== 3 || ![a, b, c].every(Number.isFinite) || a === 0) throw new Error('expected <a> <b> <c>, with a not zero');
  return String(Number(((b * c) / a).toFixed(10)));
}
