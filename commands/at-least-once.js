export const description = 'Chance of at least one success: at-least-once <chance> <tries>';

export function run(args) {
  const [chance, tries] = args.map(Number);
  if (args.length !== 2 || !(chance >= 0 && chance <= 1) || !Number.isInteger(tries) || tries < 1) throw new Error('expected <chance from 0 to 1> <tries>');
  return String(Number((1 - (1 - chance) ** tries).toFixed(6)));
}
