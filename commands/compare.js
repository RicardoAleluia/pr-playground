export const description = 'Compare two numbers: prints <, = or >';

export function run(args) {
  const [a, b] = args.map(Number);
  if (args.length !== 2 || !Number.isFinite(a) || !Number.isFinite(b)) throw new Error('expected two numbers');
  if (a === b) return '=';
  return a < b ? '<' : '>';
}
