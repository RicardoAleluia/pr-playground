export const description = 'Count consonants';

export function run(args) {
  const text = args.join(' ');
  return String((text.normalize('NFD').match(/[b-df-hj-np-tv-z]/gi) ?? []).length);
}
