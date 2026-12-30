export const description = 'Count the characters a reader sees, emoji included';

export function run(args) {
  return String([...new Intl.Segmenter('en', { granularity: 'grapheme' }).segment(args.join(' '))].length);
}
