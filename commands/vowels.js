export const description = 'Count vowels, accents included';

export function run(args) {
  const text = args.join(' ');
  return String((text.normalize('NFD').match(/[aeiou]/gi) ?? []).length);
}
