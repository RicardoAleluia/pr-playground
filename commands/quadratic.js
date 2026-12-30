export const description = 'Solve ax² + bx + c = 0: quadratic <a> <b> <c>';

const round = (value) => String(Number(value.toFixed(4)));

export function run(args) {
  const [a, b, c] = args.map(Number);
  if (args.length !== 3 || ![a, b, c].every(Number.isFinite) || a === 0) throw new Error('expected <a> <b> <c>, with a not zero');
  const delta = b * b - 4 * a * c;
  if (delta < 0) return 'no real roots';
  const roots = [(-b - Math.sqrt(delta)) / (2 * a), (-b + Math.sqrt(delta)) / (2 * a)].sort((x, y) => x - y);
  return [...new Set(roots.map(round))].join(' ');
}
