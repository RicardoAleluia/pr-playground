export const description = 'Change between two numbers as a percentage';

export function run(args) {
  const [from, to] = args.map(Number);
  if (args.length !== 2 || !Number.isFinite(from) || !Number.isFinite(to) || from === 0) throw new Error('expected <from> <to>');
  const change = Number((((to - from) / Math.abs(from)) * 100).toFixed(2));
  return `${change > 0 ? '+' : ''}${change}%`;
}
