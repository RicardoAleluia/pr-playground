export const description = 'Check that no letter repeats';

export function run(args) {
  const letters = args.join('').toLowerCase().match(/\p{L}/gu) ?? [];
  return new Set(letters).size === letters.length ? 'yes' : 'no';
}
