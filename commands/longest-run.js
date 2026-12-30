export const description = 'Longest run of the same character';

export function run(args) {
  const runs = args.join(' ').match(/(.)\1*/gsu);
  if (!runs) throw new Error('expected some text');
  return runs.reduce((best, part) => (part.length > best.length ? part : best));
}
