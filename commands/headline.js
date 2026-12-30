export const description = 'Capitalise a headline, keeping small words in lower case';

const small = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'nor', 'of', 'on', 'or', 'the', 'to', 'up', 'with']);

export function run(args) {
  const words = args.join(' ').toLowerCase().split(/\s+/);
  return words.map((word, index) => (index && index < words.length - 1 && small.has(word)
    ? word
    : word.replace(/\p{L}/u, (letter) => letter.toUpperCase()))).join(' ');
}
