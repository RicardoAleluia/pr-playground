export const description = 'Capitalise the first letter of each sentence';

export function run(args) {
  return args
    .join(' ')
    .toLowerCase()
    .replace(/(^\s*|[.!?]\s+)(\p{L})/gu, (_, before, letter) => before + letter.toUpperCase());
}
