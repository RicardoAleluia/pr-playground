export const description = 'Solve ax + b = c: solve-linear <a> <b> <c>';

export function run(args) {
  const [a, b, c] = args.map(Number);
  if (args.length !== 3 || ![a, b, c].every(Number.isFinite) || a === 0) throw new Error('expected <a> <b> <c>, with a not zero');
  return String(Number(((c - b) / a).toFixed(10)));
}
